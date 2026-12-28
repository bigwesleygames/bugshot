/* Bug Shot, o motor do site. Desenha a arte do jogo numa tela só, em WebGL2, sem biblioteca nenhuma.
   Regra da casa: a rolagem é a do navegador. Aqui só se desenha. */
'use strict';

// ---------------------------------------------------------------- contas
const lim = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const tre = (p, a, b) => lim((p - a) / (b - a));            // um pedaço da cena vira 0 a 1
const mis = (a, b, t) => a + (b - a) * t;
const sua = t => t * t * (3 - 2 * t);
const freia = t => 1 - (1 - t) ** 3;
const freia5 = t => 1 - (1 - t) ** 5;
const corre = t => t * t * t;
const passa = t => { const c = 1.70158; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };   // vai um pouco além e volta
const zoom = (a, b, t) => a * (b / a) ** t;                 // zoom em proporção
const acaso = n => { let h = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const persegue = (v, alvo, dt, tau) => { const r = alvo + (v - alvo) * Math.exp(-dt / tau); return Math.abs(alvo - r) < 0.0004 ? alvo : r; };
const cor = (hex, a = 1) => { const n = parseInt(hex.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255, a]; };

// ---------------------------------------------------------------- desenhista
function Motor(tela) {
  const g = tela.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!g) return null;
  const N = 22, MAX = 12000, dados = new Float32Array(N * MAX);
  let n = 0, atual = null, W = 1, H = 1, perdido = false;

  const compila = (tipo, src) => { const s = g.createShader(tipo); g.shaderSource(s, src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(s) + '\n' + src); return s; };
  const programa = (v, f) => { const p = g.createProgram(); g.attachShader(p, compila(g.VERTEX_SHADER, v)); g.attachShader(p, compila(g.FRAGMENT_SHADER, f)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) { const a = g.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = g.getUniformLocation(p, a.name); } return { p, u }; };

  // figuras: um retângulo por figura, tudo por instância. Pixel nítido e do mesmo tamanho em qualquer zoom.
  const PF = programa(`#version 300 es
  layout(location=0) in vec4 a0; layout(location=1) in vec4 a1; layout(location=2) in vec4 a2; layout(location=3) in vec4 a3; layout(location=4) in vec4 a4; layout(location=5) in vec2 a5;
  uniform vec2 uT; out vec2 vUv; flat out vec4 vR; flat out vec4 vC; flat out vec4 vM; flat out vec2 vX; out vec2 vL;
  void main(){ vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1)); vL=c; vec2 l=(c-a1.xy)*a0.zw; vec2 p=a0.xy+vec2(l.x*a1.z-l.y*a1.w,l.x*a1.w+l.y*a1.z);
    gl_Position=vec4(p.x/uT.x*2.-1.,1.-p.y/uT.y*2.,0.,1.); vUv=mix(a2.xy,a2.zw,c); vR=vec4(min(a2.xy,a2.zw),max(a2.xy,a2.zw)); vC=a3; vM=a4; vX=a5; }`,
  `#version 300 es
  precision highp float; in vec2 vUv; flat in vec4 vR; flat in vec4 vC; flat in vec4 vM; flat in vec2 vX; in vec2 vL; uniform sampler2D uS; uniform vec2 uTam; uniform float uBloco; out vec4 o;
  float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);} float b8(vec2 a){return (b2(.25*a)*.0625+b2(.5*a)*.25+b2(a));}
  void main(){ if(vX.y>0.){ float k=vX.y<1.5?vL.y:vX.y<2.5?1.-vL.y:1.-vL.x; float s=smoothstep(0.,1.,k)*vC.a; s=min(1.,floor(s*10.+b8(gl_FragCoord.xy/uBloco)*.999)/10.); o=vec4(vC.rgb*s,s); return; }
    vec2 q=vUv*uTam; vec2 d=max(fwidth(q),vec2(1e-5)); vec2 s=floor(q+.5); q=s+clamp((q-s)/d,-.5,.5);
    q=clamp(q,vR.xy*uTam+.5,vR.zw*uTam-.5); vec4 t=texture(uS,q/uTam); t.rgb*=vC.rgb; t.rgb=mix(t.rgb,vM.rgb*t.a,vM.a); t*=vC.a; t.a*=1.-vX.x; o=t; }`);

  // acabamento: onda de choque, aberração, lanterna em degraus, troca por trama, brilho
  const VT = `#version 300 es
  out vec2 v; void main(){ v=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2)); gl_Position=vec4(v*2.-1.,0.,1.); }`;
  const PB = programa(VT, `#version 300 es
  precision mediump float; in vec2 v; uniform sampler2D uS; uniform vec2 uD; uniform float uCorte; out vec4 o;
  void main(){ vec3 c=vec3(0.); float w[5]=float[5](.227,.194,.121,.054,.016);
    for(int i=-4;i<=4;i++){ vec3 t=texture(uS,v+uD*float(i)).rgb; if(uCorte>0.){ float m=max(t.r,max(t.g,t.b)); t*=smoothstep(uCorte,1.,m); } c+=t*w[abs(i)]; } o=vec4(c,1.); }`);
  const PP = programa(VT, `#version 300 es
  precision highp float; in vec2 v; uniform sampler2D uS,uB; uniform vec2 uT; uniform float uTempo,uBloco; uniform vec4 uOnda[4]; uniform vec4 uLuz; uniform vec4 uTroca; uniform vec4 uClarao; uniform vec4 uFx; uniform vec2 uGl; out vec4 o;
  float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);} float b8(vec2 a){return (b2(.25*a)*.0625+b2(.5*a)*.25+b2(a));}
  float h1(float n){return fract(sin(n*127.1)*43758.5453);}
  void main(){ vec2 px=vec2(v.x,1.-v.y)*uT; vec2 des=vec2(0.);
    for(int i=0;i<4;i++){ vec4 w=uOnda[i]; if(w.w>0.){ vec2 d=px-w.xy; float r=length(d)+1e-3; float k=(r-w.z)/(uT.y*.11); if(abs(k)<1.) des-=d/r*(1.-k*k)*sin(k*3.1416)*w.w; } }
    if(uGl.x>0.){ float faixa=floor(px.y/uBloco/uGl.y); float r=h1(faixa+floor(uTempo*24.)*7.); if(r<uGl.x) des.x+=(h1(faixa*3.+floor(uTempo*24.))-.5)*uT.x*.12*uGl.x; }
    vec2 q=px+des; vec2 u=vec2(q.x,uT.y-q.y)/uT; vec2 meio=v-.5; vec2 ab=meio*dot(meio,meio)*uFx.x*4./uT.x+vec2(des.x*.06)/uT.x;
    vec3 c=vec3(texture(uS,u+ab).r,texture(uS,u).g,texture(uS,u-ab).b);
    c+=texture(uB,u).rgb*uFx.w; vec2 bl=px/uBloco; float t=b8(bl);
    if(uLuz.w>0.){ float d=distance(px,uLuz.xy)/uLuz.z; float l=clamp((1.15-d)*2.4,0.,1.); l=floor(l*3.+t*.999)/3.; c*=mix(1.,mix(.035,1.12,l),uLuz.w); }
    if(uFx.z>0.) c*=1.-uFx.z*.22*step(.5,fract(px.y/uBloco*.5));
    c*=1.-uFx.y*smoothstep(.25,.95,length(meio)*1.28);
    if(t<uTroca.a) c=uTroca.rgb; c=mix(c,uClarao.rgb,uClarao.a); o=vec4(c,1.); }`);

  const vao = g.createVertexArray(), buf = g.createBuffer(); g.bindVertexArray(vao); g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferData(g.ARRAY_BUFFER, dados.byteLength, g.DYNAMIC_DRAW);
  [4, 4, 4, 4, 4, 2].reduce((o, t, i) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, t, g.FLOAT, false, N * 4, o); g.vertexAttribDivisor(i, 1); return o + t * 4; }, 0);
  const vazio = g.createVertexArray(); g.bindVertexArray(null);

  const alvo = () => ({ t: g.createTexture(), f: g.createFramebuffer(), w: 0, h: 0 });
  const cena = alvo(), bA = alvo(), bB = alvo();
  const ajusta = (a, w, h) => { if (a.w === w && a.h === h) return; a.w = w; a.h = h; g.bindTexture(g.TEXTURE_2D, a.t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); g.bindFramebuffer(g.FRAMEBUFFER, a.f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, a.t, 0); };

  function textura(img, cols = 1, lins = 1, reduz = false) {
    const t = { t: g.createTexture(), w: img.width || img.videoWidth, h: img.height || img.videoHeight, cols, lins, reduz };
    sobe(t, img); return t;
  }
  function sobe(t, img) {
    descarrega(); g.bindTexture(g.TEXTURE_2D, t.t); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img);
    if (t.reduz) g.generateMipmap(g.TEXTURE_2D);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, t.reduz ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
  }
  function descarrega() {
    if (!n || !atual) { n = 0; return; }
    g.useProgram(PF.p); g.uniform2f(PF.u.uT, W, H); g.uniform2f(PF.u.uTam, atual.w, atual.h); g.uniform1f(PF.u.uBloco, fx.bloco); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, atual.t);
    g.bindVertexArray(vao); g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferSubData(g.ARRAY_BUFFER, 0, dados, 0, n * N); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, n); n = 0;
  }
  const branco = (() => { const c = document.createElement('canvas'); c.width = c.height = 4; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 4, 4); return textura(c); })();
  const halo = (() => { const c = document.createElement('canvas'), T = 48; c.width = c.height = T; const x = c.getContext('2d'), im = x.createImageData(T, T), B = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
    for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) { const d = Math.hypot(i + .5 - T / 2, j + .5 - T / 2) / (T / 2); const v = lim(1 - d) ** 1.5; const q = Math.floor(v * 7 + B[j % 4][i % 4] / 16) / 7; const k = (j * T + i) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = q * 255; } x.putImageData(im, 0, 0); return textura(c); })();

  /* fig(textura, quadro, linha, x, y, largura, altura, opções). x,y é onde fica a âncora (ax, ay de 0 a 1). */
  const NADA = {};
  function fig(t, q, l, x, y, w, h, o = NADA) {
    if (!t) return; if (t !== atual || n >= MAX) { descarrega(); atual = t; }
    const i = n++ * N, cw = 1 / t.cols, ch = 1 / t.lins, d = dados; let u0 = q * cw, u1 = u0 + cw, v0 = l * ch, v1 = v0 + ch;
    if (o.rec) { u0 = o.rec[0] / t.w; v0 = o.rec[1] / t.h; u1 = o.rec[2] / t.w; v1 = o.rec[3] / t.h; }
    if (o.vira) { const k = u0; u0 = u1; u1 = k; } if (o.viraY) { const k = v0; v0 = v1; v1 = k; }
    const r = o.r || 0; d[i] = x; d[i + 1] = y; d[i + 2] = w; d[i + 3] = h; d[i + 4] = o.ax ?? 0; d[i + 5] = o.ay ?? 0; d[i + 6] = r ? Math.cos(r) : 1; d[i + 7] = r ? Math.sin(r) : 0;
    d[i + 8] = u0; d[i + 9] = v0; d[i + 10] = u1; d[i + 11] = v1; const c = o.cor; d[i + 12] = c ? c[0] : 1; d[i + 13] = c ? c[1] : 1; d[i + 14] = c ? c[2] : 1; d[i + 15] = (c && c.length > 3 ? c[3] : 1) * (o.a ?? 1);
    const m = o.mis; d[i + 16] = m ? m[0] : 0; d[i + 17] = m ? m[1] : 0; d[i + 18] = m ? m[2] : 0; d[i + 19] = m ? m[3] : 0; d[i + 20] = o.soma || 0; d[i + 21] = o.degrau || 0;
  }
  const ret = (x, y, w, h, c, a = 1) => fig(branco, 0, 0, x, y, w, h, { cor: c, a });
  // sombra em degraus de trama. lado: 1 escurece para baixo, 2 para cima, 3 para a esquerda
  const sombra = (x, y, w, h, a, lado, c = [.027, .024, .059]) => { if (a > 0) fig(branco, 0, 0, x, y, w, h, { cor: c, a, degrau: lado }); };
  const brilho = (x, y, r, c, a = 1) => fig(halo, 0, 0, x, y, r * 2, r * 2, { cor: c, a, ax: .5, ay: .5, soma: 1 });

  const fx = { onda: new Float32Array(16), luz: [0, 0, 1, 0], troca: [0, 0, 0, 0], clarao: [1, 1, 1, 0], aberr: 0, vinheta: .55, linhas: 0, brilho: .55, falha: 0, faixa: 9, bloco: 3 };
  const zera = () => { fx.onda.fill(0); fx.luz[3] = 0; fx.troca[3] = 0; fx.clarao[3] = 0; fx.aberr = 0; fx.vinheta = .55; fx.linhas = 0; fx.brilho = .55; fx.falha = 0; fx.faixa = 9; };

  function tamanho(w, h) { if (tela.width !== w || tela.height !== h) { tela.width = w; tela.height = h; } W = w; H = h; ajusta(cena, w, h); const b = Math.max(2, Math.round(Math.min(w, h) / 270)); ajusta(bA, Math.ceil(w / 4 / Math.max(1, b / 2)), Math.ceil(h / 4 / Math.max(1, b / 2))); ajusta(bB, bA.w, bA.h); }
  function comeca(fundo) { zera(); atual = null; n = 0; g.bindFramebuffer(g.FRAMEBUFFER, cena.f); g.viewport(0, 0, W, H); g.clearColor(fundo[0], fundo[1], fundo[2], 1); g.clear(g.COLOR_BUFFER_BIT); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); }
  function termina(tempo) {
    descarrega(); g.disable(g.BLEND); g.bindVertexArray(vazio); g.activeTexture(g.TEXTURE0);
    if (fx.brilho > 0) {
      g.useProgram(PB.p); g.viewport(0, 0, bA.w, bA.h);
      g.bindFramebuffer(g.FRAMEBUFFER, bA.f); g.bindTexture(g.TEXTURE_2D, cena.t); g.uniform2f(PB.u.uD, 1.4 / bA.w, 0); g.uniform1f(PB.u.uCorte, .62); g.drawArrays(g.TRIANGLES, 0, 3);
      g.bindFramebuffer(g.FRAMEBUFFER, bB.f); g.bindTexture(g.TEXTURE_2D, bA.t); g.uniform2f(PB.u.uD, 0, 1.4 / bA.h); g.uniform1f(PB.u.uCorte, 0); g.drawArrays(g.TRIANGLES, 0, 3);
      g.bindFramebuffer(g.FRAMEBUFFER, bA.f); g.bindTexture(g.TEXTURE_2D, bB.t); g.uniform2f(PB.u.uD, 2.6 / bA.w, 0); g.drawArrays(g.TRIANGLES, 0, 3);
      g.bindFramebuffer(g.FRAMEBUFFER, bB.f); g.bindTexture(g.TEXTURE_2D, bA.t); g.uniform2f(PB.u.uD, 0, 2.6 / bA.h); g.drawArrays(g.TRIANGLES, 0, 3);
    }
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, W, H); g.useProgram(PP.p); const u = PP.u;
    g.bindTexture(g.TEXTURE_2D, cena.t); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, bB.t); g.uniform1i(u.uS, 0); g.uniform1i(u.uB, 1); g.uniform2f(u.uT, W, H); g.uniform1f(u.uTempo, tempo % 1000); g.uniform1f(u.uBloco, fx.bloco);
    g.uniform4fv(u.uOnda, fx.onda); g.uniform4fv(u.uLuz, fx.luz); g.uniform4fv(u.uTroca, fx.troca); g.uniform4fv(u.uClarao, fx.clarao); g.uniform4f(u.uFx, fx.aberr, fx.vinheta, fx.linhas, fx.brilho); g.uniform2f(u.uGl, fx.falha, fx.faixa);
    g.drawArrays(g.TRIANGLES, 0, 3); g.activeTexture(g.TEXTURE0);
  }
  tela.addEventListener('webglcontextlost', e => { e.preventDefault(); perdido = true; });
  tela.addEventListener('webglcontextrestored', () => location.reload());
  return { fig, ret, sombra, brilho, textura, sobe, tamanho, comeca, termina, fx, descarrega, get W() { return W; }, get H() { return H; }, get perdido() { return perdido; }, branco, halo };
}
