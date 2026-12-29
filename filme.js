/* Bug Shot, o filme do site. Cada cena é uma conta: dado o avanço da rolagem (p, de 0 a 1) e o relógio, desenha.
   A rolagem move a câmera; o relógio move os bonecos. Por isso volta para trás sem defeito. */
'use strict';
(() => {
const raiz = document.documentElement, $ = s => document.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
let url = new URLSearchParams(location.search), PARADO = url.has('cena') || url.has('p');   // modo de conferência: desenha um quadro e para
const guarda = { le(k) { try { return localStorage.getItem(k); } catch { return null; } }, poe(k, v) { try { localStorage.setItem(k, v); } catch { /* sem memória, sem drama */ } } };
const TINTA = cor('#07060f'), CREME = cor('#fff3d6'), OURO = cor('#ffd23f'), AGUA = cor('#3fe3cd'), RUBRO = cor('#ff2b1c'), GOSMA = cor('#8cf03c');

// ---------------------------------------------------------------- letras: cada uma leva tiro
function letras(el) {
  const txt = el.textContent, so = document.createElement('span'), vis = document.createElement('span'); so.className = 'so-leitor'; so.textContent = txt; vis.setAttribute('aria-hidden', 'true'); let i = 0;
  for (const palavra of txt.split(' ')) { const w = document.createElement('span'); w.className = 'w'; for (const ch of palavra) { const l = document.createElement('span'); l.className = 'l'; l.textContent = ch; l.style.setProperty('--i', i++); w.append(l); } vis.append(w, ' '); }
  el.replaceChildren(so, vis);
}

// ---------------------------------------------------------------- estado
const E = { t: 0, dt: 0, P: 0, dens: 1, mx: 0, my: 0, px: 0, py: 0, rato: false, clicou: -9, preso: false, arma: 'pistol', tiros: 1, fura: false, leque: false, mortos: 0, nTiro: 0, saltou: false, entrou: 0, cena: null, carta: null, vel: 0 };
let M = null; const T = {}, C = {}; let cenas = [], dona = null;
const K = () => Math.max(M.W / 640, M.H / 360), RETRATO = () => M.H > M.W * 1.05, D = v => v * E.dens;

const marcas = {};
function idade(nome, vale) { if (!vale) { delete marcas[nome]; return -1; } if (!(nome in marcas)) marcas[nome] = PARADO ? E.t - (+url.get('idade') || 9) : E.saltou ? E.t - 99 : E.t; return E.t - marcas[nome]; }
const sacode = { t: -9, f: 0 }; const treme = (f, t = E.t) => { if (f >= sacode.f * (1 - (t - sacode.t) / .4)) { sacode.t = t; sacode.f = f; } };
const tremor = () => { const i = E.t - sacode.t; if (i < 0 || i > .4) return [0, 0]; const f = sacode.f * (1 - i / .4) * K(), n = Math.floor(i * 30); return [(acaso(n) * 2 - 1) * f, (acaso(n + 50) * 2 - 1) * f]; };
const ondas = []; const onda = (x, y, forca, vel = 1.5) => { ondas.push({ x, y, f: forca, v: vel, t: E.t }); if (ondas.length > 4) ondas.shift(); };

// ---------------------------------------------------------------- câmera sobre uma pintura
const O = {};   // opções reaproveitadas nas multidões
function mundo(c) { const cx = M.W / 2 + (c.tx || 0), cy = M.H / 2 + (c.ty || 0); return (t, q, l, wx, wy, o = {}) => { const z = c.z * (o.esc || 1); M.fig(t, q, l, cx + (wx - c.x) * c.z, cy + (wy - c.y) * c.z, (o.w || t.w / t.cols) * z, (o.h || t.h / t.lins) * z, o); }; }
const naTela = (c, wx, wy) => [M.W / 2 + (c.tx || 0) + (wx - c.x) * c.z, M.H / 2 + (c.ty || 0) + (wy - c.y) * c.z];
function prende(c, w = 640, h = 360) { const mx = M.W / 2 / c.z, my = M.H / 2 / c.z; c.x = 2 * mx >= w ? w / 2 : lim(c.x, mx, w - mx); c.y = 2 * my >= h ? h / 2 : lim(c.y, my, h - my); return c; }
// vai da vista "de" até o alvo encher a tela, com o alvo andando reto para o meio
function mergulha(t, de, alvo, zFim) { const z = zoom(de.z, zFim, t), k = de.z * (1 - t) / z; return { z, x: alvo.x - (alvo.x - de.x) * k, y: alvo.y - (alvo.y - de.y) * k, tx: (de.tx || 0) * (1 - t), ty: (de.ty || 0) * (1 - t) }; }
const sombra = (baixo, fb, esq = 0, fe = 0, topo = 0) => { const W = M.W, H = M.H; if (fb > 0) M.sombra(0, H * (1 - baixo), W, H * baixo, fb, 1); if (fe > 0) M.sombra(0, 0, W * esq, H, fe, 3); if (topo > 0) M.sombra(0, 0, W, H * .5, topo, 2); };
const comTremor = c => { const [x, y] = tremor(); c.tx = (c.tx || 0) + x; c.ty = (c.ty || 0) + y; return c; };

// ---------------------------------------------------------------- letreiros que ficam atrás dos bonecos
const placas = {};
function letreiro(txt, tinta = '#fff3d6', contorno = '#07060f') {
  const chave = txt + tinta + contorno; if (placas[chave]) return placas[chave];
  const c = document.createElement('canvas'), x = c.getContext('2d'), a = 200; x.font = `${a}px "Jersey 10"`; const m = x.measureText(txt); const b = contorno ? 9 : 0;
  const sobe = Math.ceil(m.actualBoundingBoxAscent), desce = Math.ceil(m.actualBoundingBoxDescent); c.width = Math.ceil(m.width) + b * 2 + 4; c.height = sobe + desce + b * 2 + 4; x.font = `${a}px "Jersey 10"`; x.textBaseline = 'alphabetic';
  if (contorno) { x.fillStyle = contorno; for (const [i, j] of [[-b, 0], [b, 0], [0, -b], [0, b], [-b, -b], [b, b], [-b, b], [b, -b]]) x.fillText(txt, b + 2 + i, b + 2 + sobe + j); }
  x.fillStyle = tinta; x.fillText(txt, b + 2, b + 2 + sobe); return (placas[chave] = M.textura(c, 1, 1, true));
}
const placa = (t, x, y, larg, o = {}) => M.fig(t, 0, 0, x, y, larg, larg * t.h / t.w, { ax: .5, ay: .5, ...o });

// ---------------------------------------------------------------- fagulhas: tudo que nasce, voa e some
let pos = [];
const estouro = (x, y, esc, tam = 'm') => pos.push({ k: 'anima', t: T['estouro_' + tam], n: T['estouro_' + tam].cols, x, y, esc, t0: E.t, fps: 22 });
const mancha = (x, y, esc) => pos.push({ k: 'anima', t: T.gosma, n: 6, x, y, esc, t0: E.t, fps: 16 });
const fagulha = (x, y, esc) => pos.push({ k: 'anima', t: T.faisca, n: 4, x, y, esc, t0: E.t, fps: 24, soma: .4 });
function chove(x, y, n, tipo, esc, forca = 1) { for (let i = 0; i < n && pos.length < 420; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, v = (260 + Math.random() * 520) * forca; pos.push({ k: tipo, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, vr: (Math.random() - .5) * 14, esc: esc * (.8 + Math.random() * .6), t0: E.t, dura: 1.1 + Math.random() * .9, c: Math.random() }); } }
const LATAS = [cor('#e8303a'), cor('#35b6ff'), cor('#ffb52e'), cor('#a34bff')];
function fagulhas() {
  const g = 1500 * E.dens;
  pos = pos.filter(f => { const i = E.t - f.t0;
    if (f.k === 'anima') { const q = Math.floor(i * f.fps); if (q >= f.n) return false; if (q >= 0) M.fig(f.t, q, 0, f.x, f.y, f.t.w / f.t.cols * f.esc, f.t.h * f.esc, { ax: .5, ay: .5, soma: f.soma }); return true; }
    if (i > f.dura || f.y > M.H + 90) return false; f.vy += g * E.dt * (f.k === 'papel' ? .35 : 1); if (f.k === 'papel') { f.vx *= .985; f.vy *= .985; } f.x += f.vx * E.dens * E.dt; f.y += f.vy * E.dt * E.dens; f.r += f.vr * E.dt; const s = f.esc;
    if (f.k === 'commit') M.fig(T.commit, Math.floor(E.t * 9 + f.c * 7) % 2, 0, f.x, f.y, 10 * s, 10 * s, { ax: .5, ay: .5 });
    else if (f.k === 'caco') M.fig(T.cacos, Math.floor(f.c * 7), 0, f.x, f.y, 34 * s, 26 * s, { ax: .5, ay: .5, r: Math.round(f.r * 2) / 2 });
    else if (f.k === 'papel') M.fig(M.branco, 0, 0, f.x, f.y, 15 * s * Math.max(.15, Math.abs(Math.cos(f.r))), 20 * s, { ax: .5, ay: .5, r: f.r * .4, cor: CREME });
    else if (f.k === 'lata') { M.fig(M.branco, 0, 0, f.x, f.y, 9 * s, 15 * s, { ax: .5, ay: .5, r: f.r, cor: LATAS[Math.floor(f.c * 4)] }); M.fig(M.branco, 0, 0, f.x, f.y, 9 * s, 3 * s, { ax: .5, ay: 2.4, r: f.r, cor: CREME }); }
    else M.fig(M.branco, 0, 0, f.x, f.y, 3 * s, 3 * s, { ax: .5, ay: .5, cor: f.c > .5 ? OURO : AGUA, soma: .5 });
    return true; });
}

// ---------------------------------------------------------------- o herói: corpo, braço que mira em 31 ângulos e clarão, como no jogo
const ANC = { parado: [[0, 0], [0, 0], [0, 1], [0, 1], [0, 1], [0, 1], [0, 0], [0, 0]], corre: [[2, -1], [2, -1], [2, 0], [2, -1], [2, -2], [2, -2], [2, -1], [2, -1], [2, 0], [2, -1], [2, -2], [2, -2]], pula: [[0, -1], [0, -1], [0, -1], [0, -1], [0, -1], [-1, -1], [-1, 0], [-2, 0]] };
const LINHA = { parado: 0, corre: 1, vence: 2, pula: 3, rola: 4 }, QTD = { parado: 8, corre: 12, vence: 10, pula: 8, rola: 12 }, CLARAO = { pistol: 0, compiler: 2, bazooka: 4 };
const novoHeroi = () => ({ x: 0, y: 0, esc: 2, anim: 'parado', q: 0, arma: 'pistol', mx: 0, my: 0, recuo: 0, prox: 0, bx: 0, by: 0, lado: 1, soCorpo: false });
function heroi(h, sombra = true) {
  const s = h.esc, inteiro = h.anim === 'vence' || h.anim === 'rola'; const q = ((Math.floor(h.q) % QTD[h.anim]) + QTD[h.anim]) % QTD[h.anim]; if (!inteiro && Math.abs(h.mx - h.x) > 3 * s) h.lado = h.mx < h.x ? -1 : 1; const d = h.lado;
  const sx = h.mx - (h.x + 4 * s * d), sy = h.my - (h.y - 31 * s); const up = lim(Math.round(Math.atan2(-sy, Math.max(0, sx * d)) * 180 / Math.PI / 5) * 5, -60, 90), i = (up + 60) / 5; h.recuo = Math.max(0, h.recuo - E.dt * 22);
  if (sombra) M.ret(h.x - 14 * s, h.y, 28 * s, s, TINTA, .55);
  M.fig(T.nico_corpo, q, LINHA[h.anim], h.x, h.y - 36 * s, 96 * s, 80 * s, { ax: .5, ay: .5, vira: d < 0 }); if (inteiro || h.soCorpo) return;
  const [ax, ay] = ANC[h.anim][q], b = MED.boca[h.arma][i]; M.fig(T['braco_' + h.arma], i, h.recuo > 1.5 ? 2 : h.recuo > 0 ? 1 : 0, h.x + ax * s * d, h.y - 36 * s + ay * s, 96 * s, 80 * s, { ax: .5, ay: .5, vira: d < 0 });
  h.bx = h.x + (b[0] + ax) * s * d; h.by = h.y + (b[1] + ay) * s; h.ang = Math.atan2(-Math.sin(up * Math.PI / 180), Math.cos(up * Math.PI / 180) * d);
  if (h.recuo > 1) { M.fig(T.clarao, i, CLARAO[h.arma] + (h.recuo > 2 ? 0 : 1), h.bx, h.by, 56 * s, 56 * s, { ax: .5, ay: .5, vira: d < 0 }); M.brilho(h.bx, h.by, 26 * s, h.arma === 'pistol' ? AGUA : OURO, .5); }
}

// ---------------------------------------------------------------- tiros
let balas = [], alvos = [];
const CADENCIA = { pistol: .27, compiler: .115, bazooka: 1.05 };
function atira(h, tx, ty, auto = false) {
  if (E.t < h.prox || !h.bx) return false; h.prox = E.t + CADENCIA[h.arma] * (auto ? E.leque ? .6 : 1.25 : 1); h.recuo = 3.4; E.nTiro++;
  const foguete = h.arma === 'bazooka', v = D(foguete ? 1500 : 2300), a = Math.atan2(ty - h.by, tx - h.bx), uma = (ang, lado = 0) => balas.push({ x: h.bx + Math.cos(ang + 1.57) * lado, y: h.by + Math.sin(ang + 1.57) * lado, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, a: ang, foguete, fura: E.fura && !foguete, fim: auto ? 9e9 : Math.hypot(tx - h.bx, ty - h.by), and: 0, esc: h.esc, t0: E.t, auto, ja: new Set() });
  if (foguete) uma(a); else if (E.leque && E.nTiro % 3 === 0) for (const k of [-.42, -.21, 0, .21, .42]) { uma(a + k, -4 * h.esc); uma(a + k * .8, 4 * h.esc); } else for (let i = 0; i < E.tiros; i++) uma(a, (i - (E.tiros - 1) / 2) * 7 * h.esc);
  som(foguete ? 'bazuca' : h.arma === 'compiler' ? 'compilador' : 'pistola', auto ? .35 : .7); return true;
}
function bate(b, x, y) {
  if (b.foguete) { estouro(x, y, 2.2 * b.esc / 2, 'g'); onda(x, y, D(34), 1.7); treme(4); chove(x, y, 12, 'faisca', b.esc); som('estouro', .8); derruba(x, y, D(230)); for (const a of alvos) if (x > a.x0 - D(150) && x < a.x1 + D(150) && y > a.y0 - D(150) && y < a.y1 + D(150)) a.bate(b, x, y); return; }
  fagulha(x, y, b.esc * .8);
}
function balasAndam() {
  balas = balas.filter(b => { const passo = Math.hypot(b.vx, b.vy) * E.dt; let acabou = false;
    for (let k = 1; k <= 4 && !acabou; k++) { const x = b.x + b.vx * E.dt * k / 4, y = b.y + b.vy * E.dt * k / 4; for (const a of alvos) if (!b.ja.has(a.id) && x > a.x0 && x < a.x1 && y > a.y0 && y < a.y1) { b.ja.add(a.id); if (b.foguete) bate(b, x, y); else a.bate(b, x, y); if (!b.fura || a.parede) { acabou = true; break; } } }
    b.x += b.vx * E.dt; b.y += b.vy * E.dt; b.and += passo; if (acabou) return false;
    if (b.and >= b.fim) { if (!b.bateu) { const x = b.x - Math.cos(b.a) * (b.and - b.fim), y = b.y - Math.sin(b.a) * (b.and - b.fim); bate(b, x, y); if (!b.foguete) { onda(x, y, D(7), .8); derruba(x, y, D(6)); } b.bateu = true; } if (!b.fura) return false; }
    if (b.x < -90 || b.x > M.W + 90 || b.y < -90 || b.y > M.H + 90) return false;
    if (b.foguete) { M.fig(T.foguete, 0, 0, b.x, b.y, 24 * b.esc, 12 * b.esc, { ax: .5, ay: .5, r: b.a }); M.brilho(b.x, b.y, 24 * b.esc, OURO, .7); if (Math.random() < .7) pos.push({ k: 'faisca', x: b.x, y: b.y, vx: -b.vx * .1, vy: -60, r: 0, vr: 0, esc: b.esc, t0: E.t, dura: .4, c: Math.random() }); }
    else { M.fig(T.bala, 0, 0, b.x, b.y, 10 * b.esc, 5 * b.esc, { ax: .8, ay: .5, r: b.a, soma: .3 }); M.brilho(b.x, b.y, 9 * b.esc, AGUA, .45); }
    return true; });
}
// letra acertada cai da página e volta sozinha
function derruba(x, y, raio) {
  if (PARADO) return; const cx = x / E.dens, cy = y / E.dens, r = raio / E.dens; let alvo = [];
  if (r < 20) { const l = document.elementFromPoint(cx, cy)?.closest?.('.l'); if (l) alvo = [l]; } else alvo = $$('.on .l, .entra .l, .solta .l').filter(l => { const b = l.getBoundingClientRect(); return Math.hypot(b.x + b.width / 2 - cx, b.y + b.height / 2 - cy) < r; });
  for (const l of alvo) { if (l.dataset.cai) continue; l.dataset.cai = 1; const b = l.getBoundingClientRect(), dx = (b.x + b.width / 2 - cx) * (r < 20 ? 1.2 : 2.6) + (Math.random() - .5) * 60, gira = (Math.random() - .5) * 420;
    l.animate([{ transform: 'none', color: '#fff' }, { transform: `translate(${dx * .35}px,${-40 - Math.random() * 60}px) rotate(${gira * .3}deg)`, offset: .28, easing: 'cubic-bezier(.5,0,1,.6)' }, { transform: `translate(${dx}px,${innerHeight - b.y + 80}px) rotate(${gira}deg)` }], { duration: 760, fill: 'forwards' }).onfinish = a => setTimeout(() => { a.target?.cancel?.(); l.animate([{ transform: 'translateY(-70vh)' }, { transform: 'translateY(6px)', offset: .8 }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.4,0,.7,1)' }); delete l.dataset.cai; }, 1500); }
  if (alvo.length && r < 20) { chove(x, y, 4, 'faisca', 2.4 * E.dens); som('batida', .5); }
}
function conta(n = 1) { E.mortos += n; const p = $('#placar'); p.hidden = false; p.querySelector('b').textContent = E.mortos.toLocaleString('pt-BR'); p.querySelector('span').textContent = E.mortos === 1 ? 'bug a menos' : 'bugs a menos'; p.classList.remove('pulo'); void p.offsetWidth; p.classList.add('pulo'); }

// ---------------------------------------------------------------- robôs que andam pelo chão
function Bando() {
  const l = []; let prox = 0, n = 0;
  return { l,
    passo(o) { // o: cada, max, xNasce, lado, alvoX, vel, tipos
      if (E.t > prox && l.filter(b => !b.fim).length < o.max) { prox = E.t + o.cada * (.7 + Math.random() * .6); const lado = o.lado ?? (Math.random() < .5 ? -1 : 1); l.push({ id: 'b' + (++n) + Math.random(), tipo: o.tipos[Math.floor(Math.random() * o.tipos.length)], v: Math.floor(Math.random() * 3), x: o.nasce[lado < 0 ? 0 : 1], lado, vida: o.vida || 1, f: Math.random() * 12, vel: o.vel * (.8 + Math.random() * .4), fim: 0, dano: -9 }); }
      for (const b of l) if (!b.fim) { const para = Math.abs(b.x - o.alvoX) < (o.perto || 40); if (!para) b.x -= b.lado * b.vel * E.dt; b.f += E.dt * (para ? 5 : 11); }
      for (let i = l.length - 1; i >= 0; i--) if (l[i].fim && E.t - l[i].fim > .9 || Math.abs(l[i].x) > 5000) l.splice(i, 1); },
    desenha(c, chao, premio = 2) { const m = mundo(c); for (const b of l) { const nome = b.tipo === 'zumbi' ? 'zumbis' : 'comuns', med = MED[nome], mm = MED[nome + '_morre'], branco = E.t - b.dano < .07;
        if (b.fim) { const q = Math.floor((E.t - b.fim) * 16); if (q < 12) m(T[nome + '_morre'], q, b.v, b.x, chao + 2, { ax: b.lado > 0 ? 1 - mm.cx / mm.w : mm.cx / mm.w, ay: 1, vira: b.lado > 0 }); continue; }
        m(T[nome], Math.floor(b.f) % 12, b.v, b.x, chao + 1, { ax: b.lado > 0 ? 1 - med.cx / med.w : med.cx / med.w, ay: 1, vira: b.lado > 0, mis: branco ? [1, 1, 1, .85] : null });
        const [x, y] = naTela(c, b.x, chao), z = c.z; alvos.push({ id: b.id, x0: x - 17 * z, x1: x + 17 * z, y0: y - 56 * z, y1: y + 2 * z, bate: (tiro, bx, by) => { if (b.fim) return; b.dano = E.t; b.vida -= tiro.foguete ? 9 : 1; b.x += Math.sign(tiro.vx) * 2; fagulha(bx, by, z * .7); if (b.vida <= 0) { b.fim = E.t; mancha(x, y - 24 * z, z * .55); chove(x, y - 30 * z, premio, 'commit', z * .8); if (!tiro.auto) conta(); som('queda', tiro.auto ? .25 : .5); } } }); } },
    perto(x) { let m = null, d = 9e9; for (const b of l) if (!b.fim && Math.abs(b.x - x) < d) { d = Math.abs(b.x - x); m = b; } return m; } };
}

// ================================================================ AS CENAS
const nicoPista = novoHeroi(), nicoSala = novoHeroi(), nicoGrande = novoHeroi();
const chaoY = () => M.H - D(8);

// ---------- 1. o tiro
{ const drones = [0, 1, 2].map(i => ({ i, morto: -9, volta: 0, x: 0, y: 0 })), bando = Bando();
  const FURO = { x: 325, y: 187 }, VIDRO = { x: 344, y: 150 };
  C.inicio = { pista: 1, fundo: TINTA, desenha(p) {
    const alto = RETRATO(), k = K(), ti = E.t - E.entrou, abre = freia5(tre(ti, .55, 1.5)), mer = corre(tre(p, .2, 1));
    const z = alto ? M.W / 380 : k * 1.03, de = { z, x: alto ? 300 : 322 - E.px * 7, y: alto ? 180 : 188 - E.py * 5, tx: 0, ty: alto ? -M.H * .20 : 0 }; if (!alto) prende(de);
    const c = comTremor(mergulha(mer > 0 ? mer : (1 - abre) * .78, de, mer > 0 ? FURO : VIDRO, k * (mer > 0 ? 34 : 17))), m = mundo(c), r = Math.sin(E.t * 1.3) * .6;
    m(T.crash, 0, 0, 0, r, { vira: true });
    // o vidro respira: brilho que troca de cor e uma linha de varredura
    const [gx, gy] = naTela(c, VIDRO.x, VIDRO.y), pulso = .5 + .5 * Math.sin(E.t * 5) * Math.sin(E.t * 1.7); M.brilho(gx, gy, 170 * c.z, [.55, .25, 1], .28 + .14 * pulso); M.brilho(gx, gy + 20 * c.z, 90 * c.z, [1, .75, .25], .16 * pulso);
    // fagulhas do furo
    const [fx, fy] = naTela(c, FURO.x - 8, FURO.y + 6); if (ti > .55) for (let i = 0; i < 14; i++) { const f = (E.t * (.7 + acaso(i) * .5) + acaso(i + 40)) % 1.6; if (f > 1) continue; const vx = (acaso(i + 9) - .62) * 120, x = fx + vx * f * c.z, y = fy + (-26 * f + 120 * f * f) * c.z, l = (i % 3 ? 1.4 : 2.2) * c.z; M.ret(x, y, l, l, i % 2 ? AGUA : OURO, 1 - f * .7); }
    // drones em volta do monitor
    if (ti > 1.2) for (const d of drones) { if (E.t < d.volta) continue; const nasce = freia(tre(E.t, Math.max(d.volta, E.entrou + 1.2 + d.i * .25), Math.max(d.volta, E.entrou + 1.2 + d.i * .25) + .9)), a = E.t * (.5 + d.i * .13) + d.i * 2.1; const ax = [430, 250, 520][d.i] + Math.cos(a) * [70, 60, 46][d.i], ay = [62, 40, 150][d.i] + Math.sin(a * 1.7) * [26, 18, 40][d.i];
        d.x = mis(FURO.x, ax, nasce); d.y = mis(FURO.y, ay, nasce); const vira = Math.cos(a + 1.57) < 0, s = 1.05 * (.3 + .7 * nasce); m(T.drones, Math.floor(E.t * 16 + d.i * 3) % 12, 0, d.x, d.y, { ax: .48, ay: .4, esc: s, vira }); const [x, y] = naTela(c, d.x, d.y), rr = 24 * c.z;
        if (p < .5) alvos.push({ id: 'd' + d.i, x0: x - rr, x1: x + rr, y0: y - rr, y1: y + rr, bate: t => { if (E.t < d.volta) return; d.volta = E.t + 2.4; pos.push({ k: 'anima', t: T.drones_morre, n: 8, x, y, esc: c.z, t0: E.t, fps: 16 }); estouro(x, y, c.z * .6, 'p'); chove(x, y, 5, 'commit', c.z * .7); onda(x, y, D(14), 1.1); treme(1.6); if (!t.auto) conta(); som('queda', .6); } }); }
    // a abertura: dentro da tela, o vidro racha e a câmera é jogada para trás
    if (ti < .55) { M.fx.falha = .75; M.fx.faixa = 7; M.fx.aberr = D(26); M.fx.linhas = 1; } const crac = idade('crac', ti >= .55); if (crac >= 0 && crac < .05 && !C.inicio.fez) { C.inicio.fez = true; treme(9); onda(gx, gy, D(70), 1.7); chove(M.W * .5, M.H * .45, 26, 'caco', k * .9, 1.7); som('vidro', .8); } if (crac < 0) C.inicio.fez = false;
    M.fx.clarao = [1, 1, 1, lim(.9 - crac * 7)]; if (crac < 0) M.fx.clarao[3] = 0; M.fx.aberr += D(10) * (1 - abre) + D(16) * mer;
    if (alto) { const by = naTela(c, 0, 360)[1]; if (by < M.H) { M.sombra(0, by - M.H * .2, M.W, M.H * .2 + 2, 1, 1, TINTA); M.ret(0, by, M.W, M.H - by, TINTA); } } else sombra(.62, .82, .5, .35);
    // robôs pelo chão
    const cc = { z: nicoPista.esc, x: M.W / 2 / nicoPista.esc, y: M.H / 2 / nicoPista.esc }; if (ti > 2 && p < .7) { bando.passo({ cada: 2.1, max: 4, lado: 1, nasce: [0, M.W / cc.z + 30], alvoX: nicoPista.x / cc.z, vel: 34, tipos: ['comum', 'zumbi'], perto: 60 }); bando.desenha(cc, chaoY() / cc.z); C.inicio.perto = bando.perto(nicoPista.x / cc.z); C.inicio.cc = cc; }
    // dentro da tela: folhas de código passam pela câmera até a linha do Davi
    const dentro = tre(p, .44, .74); if (dentro > 0) { M.ret(0, 0, M.W, M.H, TINTA, .94 * dentro); M.brilho(M.W / 2, M.H / 2, M.H * .6, [.3, .22, 1], .5 * dentro * (1 - tre(p, .86, 1))); for (let i = 0; i < 18; i++) { const f = (acaso(i * 3 + 1) + mer * 1.25 + E.t * .035) % 1, a = acaso(i + 60) * 6.283, d = (.08 + f * f * 1.1) * Math.max(M.W, M.H) * .62, w = M.W * (alto ? .85 : .42) * (.12 + f * f * 1.6); M.fig(T.codigo, 0, 0, M.W * .5 + Math.cos(a) * d, M.H * .5 + Math.sin(a) * d * .8, w, w * T.codigo.h / T.codigo.w, { ax: .5, ay: .5, a: dentro * Math.sin(f * 3.1416) * .8 }); } }
    M.fx.troca = [...TINTA.slice(0, 3), tre(p, .95, .995)]; $('.titulo-inicio').classList.toggle('entra', ti > .95 || PARADO);
    const some = tre(p, .07, .32), el = $('.titulo-inicio'); el.style.transform = some > 0 ? `scale(${(1 + some * (alto ? .06 : .5)).toFixed(3)})` : ''; el.style.transformOrigin = '0 100%'; el.style.opacity = lim(1 - some * 1.35); el.style.visibility = some >= .74 ? 'hidden' : ''; }, fora() { const el = $('.titulo-inicio'); el.style.visibility = 'hidden'; el.style.opacity = 0; } }; }

// ---------- 2. era uma linha
{ const OLHO = { x: 291, y: 143 }, BOCA = { x: 300, y: 197 };
  C.linha = { pista: 1, fundo: TINTA, desenha(p) {
    const k = K(), alto = RETRATO(); const el = $('#codigo'), n = Math.floor(tre(p, .05, .29) * C.linha.cs.length + .001); if (n !== C.linha.n) { if (n > (C.linha.n ?? 0) && !E.saltou) som('tecla', .4); C.linha.n = n; C.linha.cs.forEach((c, i) => { c.classList.toggle('v', i < n); c.classList.toggle('ult', i === Math.max(0, n - 1)); }); } el.classList.toggle('fim', p > .30);
    // o vermelho do ponto e vírgula que falta cresce até tomar a página
    const cresce = tre(p, .355, .435), ru = $('#rubro'), vg = $('#virgula'), some = tre(p, .455, .495); if (cresce > 0 && some < 1) { const f = el.querySelector('.falta').getBoundingClientRect(), L = ru.offsetWidth, A = ru.offsetHeight, k1 = corre(cresce), perto = corre(tre(p, .435, .49)); const l = mis(f.left, 0, k1), t = mis(f.top, 0, k1), r = mis(L - f.right, 0, k1), b = mis(A - f.bottom, 0, k1); ru.style.clipPath = `inset(${Math.max(0, t)}px ${Math.max(0, r)}px ${Math.max(0, b)}px ${Math.max(0, l)}px)`;
      const cheia = Math.min(innerHeight * .078, innerWidth * .2), u = mis(mis(f.height * .075, cheia, k1), Math.max(innerHeight, innerWidth) * .24, perto), ay = mis(5, 1, freia(tre(p, .435, .475))), cx = (l + L - r) / 2, cy = (t + A - b) / 2; vg.style.transform = `translate(${(cx - u).toFixed(1)}px,${(cy - ay * u).toFixed(1)}px) scale(${(u / 10).toFixed(3)})`;
      ru.style.setProperty('--tom', `rgb(${mis(255, 168, cresce) | 0},${mis(43, 16, cresce) | 0},${mis(28, 18, cresce) | 0})`); for (const e of [ru, vg]) { e.style.visibility = 'visible'; e.style.opacity = 1 - some; } } else ru.style.visibility = vg.style.visibility = 'hidden';
    if (p < .45) { const a = M.W / 2.2; for (let i = 0; i < 4; i++) for (let j = -1; j < 3; j++) M.fig(T.codigo, 0, 0, i * a * .9 - 40, ((-p * M.H * (1.6 + i % 2 * 1.4) - E.t * D(9)) % (a * 1.5)) + j * a * 1.5, a * .8, a * .8 * T.codigo.h / T.codigo.w, { a: .13 + .05 * (i % 2) }); M.brilho(M.W * .5, M.H * .5, M.W * .5, [.2, .16, .6], .3); const susto = idade('erro', p > .315); if (susto >= 0 && susto < .05) { treme(3); som('erro', .6); } M.fx.falha = susto >= 0 && susto < .22 ? .5 : 0; return; }
    // o olho vermelho e o recuo: corte que casa cor com cor
    const sai = freia(tre(p, .475, .60)), vem = corre(tre(p, .90, 1)), z0 = alto ? k * .8 : k * 1.02, de = { z: z0, x: 318, y: alto ? 176 : 180, ty: 0 }; if (!alto) prende(de); de.ty = alto ? M.H * (.06 + lim((M.W / M.H - .47) * .5, 0, .07)) : M.H * .115;
    const c = comTremor(mergulha(1 - sai, de, OLHO, k * 26)), b = Math.round(Math.sin(E.t * 2.4) * 2.4) * (sai > .98 ? 1 : 0); const cf = { ...c, z: c.z * (1 + vem * .5) }, mf = mundo(cf); mf(T.fuga_fundo, 0, 0, 0, 0); mf(T.fuga_fundo, 0, 0, 0, .5, { ay: 1, viraY: true });
    const bum = idade('vidro', p > .515); if (bum >= 0 && bum < .05) { treme(8); onda(M.W / 2, M.H * .45, D(80), 1.9); som('vidro', .9); } M.brilho(...naTela(cf, 345, 186), 150 * cf.z, [.35, 1, .3], .32 + .1 * Math.sin(E.t * 7));
    // letra grande entre o monitor e o drone
    const l1 = letreiro('Era UMA'), l2 = letreiro('linha.'), ent = passa(tre(p, .56, .645)); if (p > .555 && p < .97) { if (alto) { const hl = Math.min(M.W * .9 * l1.h / l1.w, M.H * .118); placa(l1, M.W * .5, M.H * .165 - (1 - ent) * M.H * .4, hl * l1.w / l1.h); placa(l2, M.W * .5, M.H * .165 + hl * 1.12 - (1 - ent) * M.H * .5, hl * l2.w / l2.h); } else { const L = letreiro('Era UMA linha.'); placa(L, M.W * .5, M.H * .205 - (1 - ent) * M.H * .5, Math.min(M.W * .82, M.H * .235 * L.w / L.h) * (1 + vem * .4)); } }
    // o drone, com o olho aceso
    const s = 1 + (1 - sai) * 0 + vem * 9, [ox, oy] = naTela(c, BOCA.x, BOCA.y + b), bx = mis(ox, M.W / 2, sua(tre(vem, 0, .5))), by = mis(oy, M.H / 2, sua(tre(vem, 0, .5))), zd = c.z * s, W2 = MED.drone; M.fig(T.drone, 0, 0, bx + (W2[0] - BOCA.x) * zd, by + (W2[1] - BOCA.y) * zd, T.drone.w * zd, T.drone.h * zd);
    const ex = bx + (OLHO.x - BOCA.x) * zd, ey = by + (OLHO.y - BOCA.y) * zd; M.brilho(ex, ey, 46 * zd * (1 + .12 * Math.sin(E.t * 9)), RUBRO, .55 * (1 - vem)); if (p > .62 && p < .9) alvos.push({ id: 'chefao', x0: bx - 70 * zd, x1: bx + 80 * zd, y0: by - 95 * zd, y1: by + 45 * zd, bate: (t, x, y) => { fagulha(x, y, zd * .6); treme(1.4); C.linha.dano = E.t; som('batida', .5); } }); if (E.t - (C.linha.dano ?? -9) < .07) M.fig(T.drone, 0, 0, bx + (W2[0] - BOCA.x) * zd, by + (W2[1] - BOCA.y) * zd, T.drone.w * zd, T.drone.h * zd, { mis: [1, 1, 1, .8] });
    // cacos de vidro passando pela câmera
    for (let i = 0; i < 18; i++) { const v = tre(p, .515 + acaso(i) * .03, .615 + acaso(i + 7) * .07); if (v <= 0 || v >= 1) continue; const a = acaso(i + 20) * 6.283, d = freia(v) * (.35 + acaso(i + 30) * .75) * M.W * .75, e = k * (.7 + v * 4.2 * acaso(i + 3)); M.fig(T.cacos, i % 7, 0, M.W * .54 + Math.cos(a) * d, M.H * .48 + Math.sin(a) * d * .7, 68 * e, 52 * e, { ax: .5, ay: .5, r: Math.round((a + v * 5) * 4) / 4 }); }
    M.fx.aberr = D(12) * (1 - sai) + D(20) * vem; if (vem < .3) sombra(.42, .86 * sai * (1 - vem * 3)); M.fx.troca = [0, 0, 0, tre(p, .95, .995)]; } }; }

// ---------- 3. o jogo de verdade: uma tevê liga, enche a tela e depois recua para uma parede de tevês
C.jogo = { pista: 1, fundo: [0, 0, 0], z: 3, desenha(p) {
  const cx = $('#cinema'), par = $('#parede'), lig = tre(p, .015, .07), abr = freia(tre(p, .07, .155)), fecha = corre(tre(p, .91, .97)), ponto = tre(p, .97, .995);
  const y = 50 * (1 - abr * (1 - fecha)) - .25 * (lig > 0 ? 1 : 0), x = Math.max(50 * (1 - lig), 50 * ponto); cx.style.visibility = p > .015 && p < .995 ? 'visible' : 'hidden'; cx.style.clipPath = `inset(${y}% ${x}%)`;
  const f = Math.max(1 - abr, fecha); cx.style.filter = f > .01 ? `brightness(${1 + f * 4}) saturate(${1 - f * .7})` : '';
  const recua = sua(tre(p, .635, .80)); par.style.transform = `scale(${(C.jogo.z ** (1 - recua)).toFixed(4)})`; par.style.setProperty('--r', recua.toFixed(3)); par.classList.toggle('acesa', p > .70 && p < .995); const liga2 = idade('parede', p > .70); if (liga2 >= 0 && liga2 < .05) som('nivel', .5);
  if (lig > 0 && lig < 1 && !E.saltou) M.brilho(M.W / 2, M.H / 2, M.W * .4, [.6, .8, 1], .4);
  for (const v of C.jogo.vs ||= $$('#parede video')) { const meio = v.id === 'luta'; if (!meio && v.preload === 'none') v.preload = 'auto'; const toca = !PARADO && p < .985 && p > (meio ? .03 : .6); if (toca && v.paused) v.play().catch(() => {}); if (!toca && !v.paused) v.pause(); } }, fora() { for (const v of C.jogo.vs || []) if (!v.paused) v.pause(); $('#cinema').style.visibility = 'hidden'; $('#parede').classList.remove('acesa'); } };

// ---------- 4. fique com uma
{ const bando = Bando(), CHAO = 316; let nivel = -1;
  const ECO = { copia: 'Um tiro virou dois.', regex: 'O tiro passa por um e pega o de trás.', compila: 'Agora ela não para de atirar.' };
  C.cartas = { pista: 0, fundo: cor('#0b0a1a'), desenha(p) {
    const alto = RETRATO(), z = alto ? M.W / 285 : Math.max(M.W / 640, M.H / 336) * 1.02, meia = M.W / 2 / z, h = nicoSala, anda = tre(p, 0, 1), c = comTremor({ z, x: alto ? mis(150, 210, anda) : mis(meia, 640 - meia, .3 + anda * .4), y: 336 - M.H / 2 / z + 1.5 }), m = mundo(c); m(T.lab_b, 0, 0, 0, 0);
    for (const [x, y, r, cr] of [[217, 246, 60, GOSMA], [343, 244, 60, GOSMA], [419, 246, 56, GOSMA], [549, 146, 70, [1, .75, .35]]]) M.brilho(...naTela(c, x, y), r * z, cr, .2 + .1 * Math.sin(E.t * 6 + x)); const escolha = p > .565 || E.carta; const combo = p > .735; sombra(0, 0, 0, 0, p < .56 ? .78 : .74);
    const qual = E.carta || 'copia'; E.tiros = combo ? 2 : escolha && qual === 'copia' ? 2 : 1; E.fura = combo || escolha && qual === 'regex'; E.leque = combo; E.arma = combo || escolha && qual === 'compila' ? 'compiler' : 'pistol';
    h.x = naTela(c, alto ? c.x - 78 : c.x - meia * .5, 0)[0]; h.y = naTela(c, 0, CHAO)[1]; h.esc = z; h.arma = E.arma; h.q = E.t * 7; const hx = alto ? c.x - 78 : c.x - meia * .5;
    const alcance = combo ? 900 : Math.min(meia * 1.02, 230); if (combo && !C.cartas.cheio) for (let i = 0; i < 30; i++) bando.l.push({ id: 'e' + i + Math.random(), tipo: i % 4 ? 'comum' : 'zumbi', v: i % 3, x: hx + 110 + i * 17 + Math.random() * 12, lado: 1, vida: 2, f: i * 5 % 12, vel: 90 + Math.random() * 60, fim: 0, dano: -9 }); C.cartas.cheio = combo; bando.passo({ cada: combo ? .055 : escolha ? .62 : .95, max: combo ? 60 : escolha ? 8 : 5, lado: 1, nasce: [0, c.x + meia + 26], alvoX: hx, vel: combo ? 150 : 58, tipos: ['comum', 'comum', 'zumbi'], perto: 52, vida: escolha && !combo ? 1 : 2 }); bando.desenha(c, CHAO, combo ? 3 : 1);
    const a = bando.perto(hx), livre = E.t - E.clicou > 1.4 || !E.rato; let mx = E.mx, my = E.my; if (livre && a) { [mx, my] = naTela(c, a.x, CHAO - 30); } else if (livre) { mx = h.x + D(400); my = h.y - 30 * z; } h.mx = mx; h.my = my; if (combo) h.my += Math.sin(E.t * 7) * 34 * z; heroi(h); if (livre && a && a.x - hx < alcance) { if (atira(h, h.mx, h.my, true)) for (const b of balas) if (b.auto) b.fim = Math.min(b.fim, alcance * 1.3 * z); } else if (E.preso) atira(h, E.mx, E.my); dona = h;
    // cartas
    const lista = $$('.carta'); if (p > .53 && !E.carta && p < .735) { lista.forEach((el, i) => { el.classList.toggle('fica', i === 0); el.classList.toggle('fora', i !== 0); }); } else if (!E.carta) lista.forEach(el => el.classList.remove('fica', 'fora')); if (p < .2 && E.carta) { E.carta = null; } const eco = $('#eco'); if (eco.dataset.q !== qual) { eco.dataset.q = qual; eco.textContent = ECO[qual]; }
    const sobe = idade('sobe', p > .225); if (sobe >= 0 && sobe < .05) { som('nivel', .7); onda(h.x, h.y - 30 * z, D(40), 1.2); } if (sobe >= 0 && sobe < .7) M.brilho(h.x, h.y - 28 * z, 90 * z * (1 + sobe), OURO, .8 * (1 - sobe / .7)); const bum = idade('combo', combo); if (bum >= 0 && bum < .05) { som('nivel', .9); treme(5); onda(M.W / 2, M.H * .3, D(70), 1.6); chove(M.W / 2, M.H * .35, 40, 'commit', z, 1.5); } if (bum >= 0) M.fx.clarao = [1, .9, .5, lim(.5 - bum * 2)];
    M.fx.troca = [...(p < .5 ? [0, 0, 0] : [.11, .16, .38]), p < .5 ? 1 - tre(p, 0, .035) : tre(p, .975, 1)]; } }; }

// ---------- 5. nove mil
{ const CEU = [28 / 255, 41 / 255, 97 / 255], GRAMA = [61 / 255, 139 / 255, 72 / 255], CAPIM = [122 / 255, 197 / 255, 88 / 255], TELA = { x: 321, y: 150 };
  const digitos = {}; const numero = (s, cx, y, alt, a = 1, tinta = '#ff4a35') => { const gs = ['0', ...s].map(ch => digitos[ch + tinta] ||= letreiro(ch, tinta, '#12193d')).slice(1); const e = alt / digitos['0' + tinta].h, L = gs.reduce((t, g) => t + g.w * e * .93, 0); let x = cx - L / 2; for (const g of gs) { M.fig(g, 0, 0, x, y + (g.h < 100 ? alt * .12 : 0), g.w * e, g.h * e, { ay: g.h < 100 ? 1 : .5, ...(g.h < 100 ? { a } : { a }) }); x += g.w * e * .93; } };
  const mapa = []; let nMapa = 0, larg = 0;
  function multidao(N, hor, s0, foge, tau) { // perspectiva em fileiras: d é a distância
    const W = M.W, H = M.H, base = H * 1.03, meio = W / 2; let ordem = 0; const fileiras = 47, lista = [];
    for (let i = 0; i < fileiras; i++) { const d = 1.0 * 1.085 ** i, s = s0 / d, passo = 29 * s, n = Math.ceil(W / passo / 2) + 2; if (s * 64 < 2.2) break; lista.push([d, s, passo, n, ordem]); ordem += n * 2; if (ordem > N * 1.3 + 60 && !foge) break; }
    larg = ordem; for (let f = lista.length - 1; f >= 0; f--) { const [d, s, passo, n, o0] = lista[f], y = hor + (base - hor) / d, some = lim((d - 1.5) / 26) * .72, vel = E.t * 15 * s / passo, desl = vel % 1, vai = Math.floor(vel);
      for (let lado = -1; lado <= 1; lado += 2) for (let j = n; j >= 0; j--) { const id = f * 977 + (j + vai) * 2 + (lado > 0 ? 1 : 0); if (corte < 1 && f > 16 && acaso(id + 9000) < .5) continue; const h1 = acaso(id), h2 = acaso(id + 5000); const cedo = o0 + (j * 2 + (lado > 0 ? 1 : 0)) * 1; let nasce = lim((N - cedo * .98) / Math.max(3, N * .06)); if (foge) nasce = 1; if (nasce <= 0) continue;
          let x = meio + lado * (j - desl + .35 + h1 * .5) * passo, yy = y + h2 * 5 * s * .8; { const ex = (x - meio) / s / 80, ed = (d - 1.04) / .82; if (ex * ex + ed * ed < 1) continue; } let r = 0, a = 1;
          if (foge) { const dx = x - meio, dy = yy - hor - (base - hor) * .34, dd = Math.hypot(dx, dy) + 30, forca = M.H * (1.9 + h1 * 2.2) * (60 * E.dens / dd + .55); const ta = Math.max(0, tau - dd / (M.H * 3.4)); if (ta > 0) { x += dx / dd * forca * ta; yy += dy / dd * forca * ta * .5 - forca * (.55 + h2 * .7) * ta + 1.6 * M.H * ta * ta; r = (h1 - .5) * 22 * ta; } if (yy > H + 80 * s || yy < -H) continue; O.mis = [.10, .04, .16, lim(ta * 2.2) * .85]; } else O.mis = some > .02 ? [CEU[0], CEU[1], CEU[2], some] : null;
          O.vira = lado > 0; O.ax = lado > 0 ? 28 / 44 : 16 / 44; O.ay = foge ? .5 : 1; O.r = r; O.a = a; const hh = 64 * s * nasce; M.fig(T.zumbis, Math.floor(E.t * 10 + h2 * 12) % 12, Math.floor(h1 * 3), x, yy - (foge ? 32 * s : 0), 44 * s, hh, O); } } }
  C.nove = { pista: 0, fundo: CEU, desenha(p) {
    const W = M.W, H = M.H, k = K(), alto = RETRATO(), foge = idade('foguete', p > .705), tb = .42;   // tb: quanto o foguete demora
    if (p < .245) { // o zumbizinho anda para trás com a rolagem
      const ent = sua(tre(p, .165, .245)), z0 = alto ? M.W / 300 : k * 1.02, de = { z: z0, x: 320 - E.px * 5, y: alto ? 168 : 178, ty: alto ? -H * .1 : 0 }; if (!alto) prende(de); const c = comTremor(mergulha(ent, de, TELA, Math.max(W / 178, H / 116))), m = mundo(c);
      m(T.zumbi_re, 0, 0, 0, 0); const passo = tre(p, .0, .17), x = mis(262, 366, passo), pe = Math.floor(passo * 26) % 2; for (let i = 3; i >= 0; i--) M.fig(T.zumbinho, 0, 0, ...naTela(c, x - i * 9 * (i ? 1 : 0) - 0, 189 - (i ? 0 : pe * 1.5)), 45 * c.z, 57 * c.z, { ax: .5, ay: 1, a: i ? .16 : 1 }); M.brilho(...naTela(c, 321, 150), 190 * c.z, [.25, .5, 1], .16); M.fx.linhas = .9; sombra(.45, .8 * (1 - ent)); M.fx.troca = [.11, .16, .38, 1 - tre(p, 0, .02)]; if (p > .16 && p < .2) M.fx.aberr = D(8); return; }
    // o mundo de pixel gordo vira o campo de verdade
    const cresce = tre(p, .405, .54), hor = H * mis(alto ? .60 : .62, alto ? .34 : .36, sua(cresce)), N = p < .405 ? Math.floor(1 + tre(p, .265, .345) * 4.01) : 5 * 1800 ** freia(cresce), s0 = k * mis(alto ? 1.0 : 1.75, alto ? .8 : 1.02, sua(tre(p, .395, .58)));
    const quente = tre(p, .47, .655), ceu = [mis(CEU[0], .36, quente), mis(CEU[1], .05, quente), mis(CEU[2], .16, quente)], chao = [mis(GRAMA[0], .20, quente), mis(GRAMA[1], .10, quente), mis(GRAMA[2], .16, quente)];
    if (foge < tb + .05) {
      const b = Math.round(k * 5); M.ret(0, 0, W, H, ceu); for (let i = 0; i < 34; i++) { const x = acaso(i) * W, y = acaso(i + 90) * hor * .86, l = (i % 5 ? .7 : 1.1) * b; if (Math.floor(E.t * 1.4 + i) % 7) M.ret(x, y, l, l, [.62, .66, .96], .85); } M.brilho(W / 2, hor, W * .62, [1, .15, .12], .5 * quente);
      if (p > .4 && p < .58) { const v = Math.max(5, Math.min(9000, Math.floor(N))), s = v.toLocaleString('pt-BR'), alt = Math.min(H * .30, W * (alto ? .34 : .2)), cai = corre(tre(p, .545, .575)); numero(s, W / 2, hor - alt * (alto ? .62 : .43) + H * .03 + cai * H * .5, alt * mis(.75, 1, cresce), .92); }
      M.ret(0, hor, W, H - hor, chao); M.ret(0, hor, W, Math.max(2, b * .5), [mis(CAPIM[0], .5, quente), mis(CAPIM[1], .12, quente), mis(CAPIM[2], .16, quente)]); for (let i = 0; i < 26; i++) { const d = 1 + acaso(i + 300) * 5, y = hor + (H * 1.03 - hor) / d; M.ret(acaso(i + 200) * W, y, b * 5 / d, b * 1.6 / d, [chao[0] * .8, chao[1] * .8, chao[2] * .8]); }
      const h = nicoSala, sN = s0 * (p < .405 ? .95 : 1);
      if (p < .405) { const lugares = alto ? [0, -1, 1, -.62, .62] : [0, -1.0, 1.0, -.52, .52]; for (let i = 0; i < 5; i++) { const q = tre(p, .262 + i * .02, .285 + i * .02); if (q <= 0) continue; const s = s0 * (i > 2 ? .74 : 1), x = W / 2 + lugares[i] * W * (alto ? .34 : .27), y = i > 2 ? mis(hor, H, .30) : mis(hor, H, .62), sq = passa(q); const gordo = i === 0 ? 1 - tre(p, .285, .31) : 0; if (gordo > 0) M.fig(T.zumbinho, 0, 0, x, y, 45 * s * 1.15, 57 * s * 1.15, { ax: .5, ay: 1 }); if (gordo < 1) M.fig(T.zumbis, Math.floor(E.t * 10 + i * 3) % 12, i % 3, x, y, 44 * s * (2 - sq), 64 * s * sq, { ax: x > W / 2 ? 28 / 44 : 16 / 44, ay: 1, vira: x > W / 2 }); } }
      else { multidao(N, hor, s0, false, 0); h.esc = s0 * 1.0; h.x = W / 2; h.y = H * 1.0 - D(10); h.arma = p > .665 ? 'bazooka' : 'compiler'; h.q = E.t * 7; const cima = p > .665; h.mx = cima ? W / 2 + D(2) : W / 2 + Math.sin(E.t * 2.1) * W * .5; h.my = cima ? h.y - H : h.y - H * .22 - Math.abs(Math.cos(E.t * 2.1)) * H * .1; if (!cima && E.rato && E.t - E.clicou < 1.4) { h.mx = E.mx; h.my = E.my; } if (foge < 0) heroi(h); else { h.mx = W / 2 + D(60); h.my = h.y - H * .8; if (foge < .06) h.recuo = 3.4; heroi(h); } if (p < .655 && p > .43) { E.tiros = 1; E.fura = false; E.leque = false; if (E.preso) atira(h, E.mx, E.my); else if (atira(h, h.mx, h.my, true)) balas.at(-1).fim = H * .3 + Math.random() * H * .2; } dona = h; }
      const silencio = sua(tre(p, .655, .69)); if (silencio > 0 && foge < tb) { M.fx.luz = [W / 2, H * .86, H * .3, silencio]; }
      if (foge >= 0 && foge < tb) { const q = foge / tb, y = mis(H * .84, hor + (H - hor) * .34, freia(q)), x = W / 2 + D(20) * Math.sin(q * 9) * (1 - q), e = k * mis(2.6, 1, q); M.fig(T.foguete, 0, 0, x, y, 24 * e, 12 * e, { ax: .5, ay: .5, r: -1.57 }); M.brilho(x, y, 90 * e * .6, OURO, .9); M.fx.luz = [x, y, H * (.3 + q * .3), 1]; if (!C.nove.saiu) { C.nove.saiu = true; som('bazuca', 1); } }
      if (foge < 0) { C.nove.saiu = false; C.nove.bum = false; } if (p > .245 && p < .3) M.fx.linhas = .9 * (1 - tre(p, .26, .3)); return; }
    // a explosão e o que sobra
    const te = foge - tb; if (!C.nove.bum) { C.nove.bum = true; if (te < .5) { treme(16); onda(W / 2, H * .52, D(130), 1.5); setTimeout(() => onda(W / 2, H * .52, D(90), 1.9), 130); setTimeout(() => onda(W / 2, H * .52, D(60), 2.3), 280); som('estourao', 1); conta(8995); chove(W / 2, H * .5, 90, 'commit', k * 1.1, 2.3); } }
    M.ret(0, 0, W, H, cor('#ff9a2e')); const raios = 14; for (let i = 0; i < raios; i++) { const a = i / raios * 6.283 + E.t * .05; M.fig(M.branco, 0, 0, W * .5, H * .6, W * 1.4, W * .1, { ax: 0, ay: .5, r: a, cor: cor('#ffb63d'), a: .8 }); } M.brilho(W * .5, H * .6, W * .5, [1, .85, .4], .55);
    if (te < 2.4) multidao(9000, H * .36, k * (alto ? .8 : 1.02), true, te); const q = Math.floor(te * 13); if (q < 12) M.fig(T.estouro_g, q, 0, W / 2, H * .52, 200 * k * 3.4, 200 * k * 3.4, { ax: .5, ay: .5 }); for (let i = 0; i < 16; i++) { const t = te - .1 - acaso(i) * .7, qq = Math.floor(t * 15); if (t > 0 && qq < 12) M.fig(T.estouro_m, qq, 0, W * (.08 + .84 * acaso(i + 60)), H * (.25 + .65 * acaso(i + 70)), 168 * k * 1.3, 168 * k * 1.3, { ax: .5, ay: .5 }); }
    for (let i = 0; i < 40; i++) { const v = .24 + acaso(i) * .3, y = ((E.t * v + acaso(i + 33)) % 1.15) * H * 1.1 - H * .08; if (te > .5) M.fig(T.commit, Math.floor(E.t * 8 + i) % 2, 0, acaso(i + 11) * W, y, 10 * k * (.7 + acaso(i + 5) * .9), 10 * k * (.7 + acaso(i + 5) * .9)); }
    const g = nicoGrande, vem = freia5(tre(te, .55, 1.2)); g.esc = alto ? H / 190 : H / 104; g.x = alto ? W * .6 : W * .755; g.y = H * (alto ? 1.06 : 1.10) + (1 - vem) * H * .9; g.arma = 'bazooka'; g.q = E.t * 7; g.mx = E.rato ? Math.min(E.mx, g.x - D(80)) : g.x - D(500); g.my = E.rato ? E.my : g.y - H * .75; heroi(g, false); if (E.preso && vem > .9) atira(g, E.mx, E.my); dona = g; for (let i = 0; i < 7; i++) { const f = (E.t * .5 + i / 7) % 1; M.ret(g.bx + Math.sin(f * 7 + i) * 8 * g.esc * f - 3 * g.esc, g.by - f * 46 * g.esc, (2 + f * 4) * g.esc, (2 + f * 4) * g.esc, cor('#7a3a4a'), .55 * (1 - f)); }
    M.fx.clarao = [1, .93, .74, lim(.82 - te * 2.6)]; M.fx.vinheta = .12; M.fx.brilho = .35; M.fx.troca = [...cor('#1c49d6').slice(0, 3), tre(p, .975, 1)]; }, fora() { C.nove.saiu = C.nove.bum = false; } }; }

// ---------- 6. a impressora e os amigos dela
{ const V = [
    { nome: 'PAPEL ATOLADO', duas: ['PAPEL', 'ATOLADO'], fundo: '#1c49d6', claro: '#3f78ff', nomeCor: '#0f2a8f', quem: [{ t: 'f_mid_printer', diz: 'Imprimindo 1 de 9999...', eu: 'Eu só queria UMA página!', solta: 'papel' }] },
    { nome: 'WI-FI DA REPÚBLICA', duas: ['WI-FI DA', 'REPÚBLICA'], fundo: '#d92f74', claro: '#ff6ea2', nomeCor: '#8d1248', quem: [{ t: 'f_mid_router', diz: 'Conectado, sem internet.', eu: 'Então para que você serve?!', solta: 'faisca' }] },
    { nome: 'ELA TEM AMIGOS', duas: ['ELA TEM', 'AMIGOS'], fundo: '#5a34c9', claro: '#8a64ff', nomeCor: '#2f1580', turma: true, quem: [   // x e pé: no computador e no celular
      { t: 'f_boss1', x: .575, y: .60, ax: .24, ay: .575, voa: 1, solta: 'caco' },
      { t: 'f_boss3', x: .905, y: .80, ax: .79, ay: .60, diz: 'NA MINHA MÁQUINA FUNCIONA!', eu: 'Então a gente entrega a sua máquina!', solta: 'caco' },
      { t: 'f_boss2', x: .715, y: .865, ax: .5, ay: .69, diz: 'SEXTA, SEIS DA TARDE! BORA JUNTAR TUDO!', eu: 'Ninguém junta código na sexta à noite!', solta: 'commit' },
      { t: 'f_mid_vending', x: .53, y: .90, ax: .19, ay: .745, diz: 'Insira uma nota. Sem troco.', eu: 'Eu já coloquei três!', solta: 'lata' },
      { t: 'f_mid_arcade', x: .865, y: .915, ax: .81, ay: .75, diz: 'Insira uma ficha! Ou corra!', eu: 'O meu recorde ainda está aí dentro!', solta: 'commit' }] }]; V.forEach(v => { v.f = cor(v.fundo); v.c = cor(v.claro); v.quem.forEach(q => { q.dano = -9; }); });
  const INI = .20, N = V.length, CADA = (1 - INI) / N; C.viloes = { pista: 1, fundo: cor('#1c49d6'), desenha(p) {
    const W = M.W, H = M.H, k = K(), alto = RETRATO(), u = Math.max(0, (p - INI) / CADA), i0 = Math.min(N - 1, Math.floor(u)), posi = i0 >= N - 1 ? N - 1 : i0 + sua(tre(u - i0, .74, 1)), acorda = idade('acorda', p > .165), sozinha = p <= .165, chegou = idade('turma', posi > N - 1.45); const [tx, ty] = tremor(); let voz = null;
    for (let j = 0; j < N; j++) { const X = (j - posi) * W, v = V[j]; if (X >= W || X <= -W) continue; const b = Math.round(k * 9), hh = Math.ceil(H / b), dorme = j === 0 && sozinha; // borda em degraus, como papel rasgado em pixel
      M.ret(X, 0, W + b * 4, H, v.f); if (X > 0) for (let i = 0; i < hh; i++) { const l = (1 + Math.floor(acaso(i + j * 50) * 4)) * b; M.ret(X - l, i * b, l + 1, b, v.f); }
      if (!dorme) (alto ? v.duas : [v.nome]).forEach((nome, l) => { const lt = letreiro(nome, v.nomeCor, null); placa(lt, X * 1.6 + W * .5 - (posi - j) * W * .2 - (u - j - .35) * W * .05 * (l ? -1 : 1), H * (alto ? .155 + l * .096 : .27), alto ? Math.min(W * .94, H * .088 * lt.w / lt.h) : Math.min(W * .95, H * .52 * lt.w / lt.h), { a: j === 0 ? lim(acorda * 5) : 1 }); });
      const brava = v.ult !== undefined && E.t - (v.quem[v.ult].fala ?? -9) < 1.9, vez = brava ? v.ult : v.turma ? [2, 1, 3, 4][Math.floor(E.t / 2.6) % 4] : 0, palco = v.turma && chegou > .9; v.quem.forEach((q, n) => { const t = T[q.t], fw = t.w / t.cols; let cx, pe, s;
        if (v.turma) { s = alto ? Math.min(H * .30 / 268, W * .50 / 211) : Math.min(H * .60 / 268, W * .29 / 211); cx = X * (1.05 + n * .05) + W * (alto ? q.ax : q.x) + tx; const cai = chegou < 0 ? 0 : passa(tre(chegou, n * .11, n * .11 + .34)); pe = H * (alto ? q.ay : q.y) + ty + (1 - cai) * H * (q.voa ? -.9 : .9) + (q.voa ? Math.sin(E.t * 2.2) * 7 * s : 0); if (chegou >= n * .11 + .2 && chegou < n * .11 + .25) treme(3); }
        else { cx = X * 1.22 + W * (alto ? .5 : .66) + tx; pe = H * (alto ? .735 : .885) + ty; const alv = alto ? Math.min(W * .84 / fw, H * .35 / t.h) : Math.min(H * .66 / t.h, W * .5 / fw); s = dorme ? alv * .82 : alv; }
        const bate = E.t - q.dano; if (!v.turma || n === 2) M.brilho(cx, pe - t.h * s * .5, H * (v.turma ? .8 : .62), v.c, .55);
        const aceso = !palco || n === vez, pulo = q.voa ? 0 : Math.abs(Math.sin(E.t * (palco && aceso ? 6.2 : 3.1) + j + n * 1.3)) * (palco && aceso ? 11 : 5) * s * (dorme ? 0 : 1), am = j === 0 && acorda >= 0 && acorda < .35 ? 1 + Math.sin(acorda * 18) * .16 * (1 - acorda / .35) : bate < .2 ? 1 + Math.sin(bate * 40) * .08 : 1; if (!q.voa) for (let g = 0; g < 5; g++) M.ret(cx - fw * s * (.42 - g * .05), pe - s * (3 - g), fw * s * (.84 - g * .1), s * 2, [0, 0, 0], .16);
        M.fig(t, dorme ? 0 : Math.floor(E.t * 9 + n * 3) % 8, 0, cx + (bate < .16 ? (acaso(Math.floor(E.t * 40)) - .5) * 16 * s : 0), pe - pulo, fw * s * (2 - am), t.h * s * am, { ax: .5, ay: 1, mis: bate < .07 ? [1, 1, 1, .9] : dorme ? [.04, .08, .3, .55] : !aceso ? [v.f[0] * .34, v.f[1] * .34, v.f[2] * .4, .56] : null });
        if (Math.abs(j - posi) < .3) alvos.push({ id: 'v' + j + n, parede: true, x0: cx - fw * s * .4, x1: cx + fw * s * .4, y0: pe - t.h * s * .94, y1: pe, bate: (tiro, x, y) => { q.dano = E.t; if (!tiro.auto && q.eu) { q.fala = E.t; v.ult = n; } fagulha(x, y, k); chove(x, y, tiro.auto ? 2 : tiro.foguete ? 26 : 7, q.solta, k * (q.solta === 'caco' ? .5 : 1)); treme(tiro.foguete ? 7 : 1.6); som('batida', .5); } });
        if (j === Math.round(posi)) { if (n === vez) voz = { cx, topo: pe - t.h * s, w: fw * s, q, eu: brava }; } }); }
    if (acorda >= 0 && acorda < .05) { treme(6); som('rugido', .8); onda(W * .66, H * .5, D(50), 1.4); chove(W * .66, H * .45, 22, 'papel', k, 1.2); } if (acorda >= 0 && acorda < .3) M.fx.clarao = [1, 1, 1, .5 - acorda * 1.8];
    // quem fala
    const j = Math.round(posi), b = $('#balao'), turma = V[j].turma, mostra = !!voz && p > .205 && Math.abs(j - posi) < .12 && (!turma || chegou > .9), txt = voz ? voz.eu ? voz.q.eu : voz.q.diz : ''; if (b.dataset.t !== txt || b.classList.contains('on') !== mostra) { b.classList.remove('on'); if (mostra) { b.textContent = txt; b.dataset.t = txt; b.classList.toggle('eu', voz.eu); void b.offsetWidth; b.classList.add('on'); } }
    if (mostra) { const w = b.offsetWidth, h = b.offsetHeight, e = E.dens, IW = innerWidth; let x, y; if (turma) { x = alto ? lim(voz.cx / e - w * .5, IW * .03, IW * .97 - w) : IW * .05; y = alto ? innerHeight * .315 - h * .5 : innerHeight * (innerHeight < 520 ? .30 : innerHeight < 760 ? .44 : .47) - h * .5; } else { x = alto ? IW * .05 : Math.max(IW * .05, voz.cx / e - voz.w / e * .5 - w * .82); y = alto ? innerHeight * .35 - h * .5 : innerHeight * .455 - h * .5; } b.style.transform = `translate(${x}px,${y}px)`; } $$('.vilao').forEach((el, i) => el.classList.toggle('on', p > .205 && Math.abs(j - posi) < .12 && i === j));
    M.fx.vinheta = .22; M.fx.brilho = .25; M.fx.troca = [...TINTA.slice(0, 3), tre(p, .985, 1)]; } }; }

// ---------- 7. três desgraças
{ const OLHOS = [[92, 268], [214, 262], [318, 276], [452, 258], [560, 270]]; C.eventos = { pista: 1, fundo: TINTA, desenha(p) {
    const W = M.W, H = M.H, k = K(), alto = RETRATO(); C.eventos.pista = 1;
    if (p < .335) { // a luz
      const z = Math.max(W / 640, H / 336) * 1.03, meia = W / 2 / z, c = comTremor({ z, x: alto ? mis(150, 420, p / .33) : 320 - E.px * 6, y: 336 - H / 2 / z + 1.5 }), m = mundo(c); if (!alto) c.x = lim(c.x, meia, 640 - meia); m(T.corredor_a, 0, 0, 0, 0); OLHOS.forEach(([x], i) => m(T[i % 2 ? 'zumbis' : 'comuns'], Math.floor(E.t * 5 + i * 4) % 12, i % 3, x, 317, { ax: .4, ay: 1, vira: x > 320 }));
      const apaga = tre(p, .03, .05), pisca = p < .05 && Math.floor(E.t * 14) % 3 === 0; const mao = E.rato || E.t - E.clicou < 2.6, lx = mao ? E.mx : W * (.5 + .38 * Math.sin(E.t * .9)), ly = mao ? E.my : H * ((alto ? .78 : .66) + .09 * Math.sin(E.t * 1.7)); if (apaga > 0) { M.fx.luz = [lx, ly, Math.min(W, H) * (alto ? .38 : .30), apaga < 1 && pisca ? .4 : 1]; OLHOS.forEach(([x, y], i) => { if (Math.floor(E.t * 2.2 + i * 1.7) % 6 === 0) return; const [ex, ey] = naTela(c, x, y); for (const d of [-4, 3]) M.ret(ex + d * z, ey, 3 * z, 3 * z, [1, .1, .06]); }); } const cai = idade('luz', p > .03); if (cai >= 0 && cai < .05) som('luz', .8); M.fx.troca = [...TINTA.slice(0, 3), Math.max(1 - tre(p, 0, .02), tre(p, .315, .335))]; return; }
    if (p < .655) { // o elevador cai: rolar é cair
      const freio = idade('freio', p > .605), z = K() * 1.02, c = comTremor({ z, x: 320, y: 180 }), m = mundo(c), corre2 = freio >= 0 ? 0 : 1; if (freio < 0) C.eventos.desce = (C.eventos.desce || 0) + E.dt * 1500 + Math.max(0, E.vel) * .5; const y = -((C.eventos.desce || 0) + (p - .335) * 9000) % 1440; for (let i = 0; i < 3; i++) m(T.elevador_fundo, 0, 0, 0, y + i * 1440 - (i ? 0 : 0));
      if (corre2) for (let i = 0; i < 26; i++) { const x = acaso(i + Math.floor(E.t * 20) * 31) * W; M.ret(x, 0, Math.max(1, k * .8), H, [.8, .85, 1], .10 + .12 * acaso(i)); } M.ret(0, 0, W, H, [1, .1, .06], .13 + .07 * Math.sin(E.t * 9));
      const treme2 = corre2 ? (acaso(Math.floor(E.t * 26)) - .5) * 4 : 0; const cf = { ...c, ty: (c.ty || 0) + treme2 * z, tx: (c.tx || 0) + treme2 * .6 * z }, mf = mundo(cf); mf(T.elevador_frente, 0, 0, 0, 0); for (const [i, x] of [[0, 120], [1, 500], [2, 415]].entries()) mf(T.comuns, Math.floor(E.t * 11 + i * 4) % 12, i, x[1], 321 - (corre2 ? 26 + i * 22 + Math.sin(E.t * 5 + i) * 10 : 0), { ax: .4, ay: 1, vira: x[1] > 320, r: corre2 ? Math.sin(E.t * 4 + i) * .3 : 0 });
      const h = nicoSala; h.esc = z; [h.x, h.y] = naTela(cf, 290, 320 - (corre2 ? 34 + Math.sin(E.t * 4) * 8 : 0)); h.anim = corre2 ? 'pula' : 'parado'; h.q = corre2 ? 4 + Math.floor(E.t * 6) % 2 : E.t * 7; h.arma = E.arma === 'bazooka' ? 'compiler' : E.arma; h.mx = E.rato ? E.mx : W * (.5 + .4 * Math.sin(E.t * 2)); h.my = E.rato ? E.my : H * .4; heroi(h, !corre2); h.anim = 'parado'; if (E.preso) atira(h, E.mx, E.my); dona = h; C.eventos.pista = 0;
      for (let i = 0; i < 24; i++) { if (freio >= .9 || p < .5) break; const f = (E.t * 2.2 + acaso(i)) % 1, l = i % 2 ? .035 : .965; M.ret(W * l + (i % 2 ? 1 : -1) * f * W * .16 * acaso(i + 4), H * .98 - f * H * (.5 + acaso(i + 8) * .5), 3 * k, 3 * k, OURO, 1 - f); } if (freio >= 0 && freio < .05) { treme(12); onda(W / 2, H, D(80), 1.6); som('estouro', .9); chove(W / 2, H * .9, 24, 'faisca', k * 1.2, 1.6); } if (freio >= 0) M.fx.clarao = [1, .9, .7, lim(.8 - freio * 3)]; M.fx.aberr = corre2 * D(alto ? 4 : 10); M.fx.troca = [...TINTA.slice(0, 3), Math.max(1 - tre(p, .335, .35), tre(p, .643, .655))]; return; }
    // o lixeiro leva o texto
    const z = Math.max(W / 640, H / 336) * 1.03, c = comTremor({ z, x: 320, y: 336 - H / 2 / z + 1.5 }), m = mundo(c); m(T.corredor_a, 0, 0, 0, 0); sombra(0, 0, 0, 0, .8); const vai = tre(p, .80, .97), alt = H * (alto ? .5 : .84), s = alt / 122, L = 56 * s, X = mis(-L * .6, W + L * .7, vai), mexe = vai > 0 && vai < 1; if (mexe) { if (Math.floor(E.t * 9) !== C.eventos.pas) { C.eventos.pas = Math.floor(E.t * 9); if (!E.saltou) treme(2.2); } for (let i = 0; i < 12; i++) { const f = (E.t * 1.8 + acaso(i)) % 1; M.ret(X - L * .5 - f * W * .16, chaoY() - acaso(i + 3) * 26 * k * f, 5 * k * (1 - f), 5 * k * (1 - f), cor('#8c93b8'), .7 * (1 - f)); } M.fig(T.coletor, Math.floor(E.t * 10) % 4, 0, X, chaoY() + 2 * k - Math.abs(Math.sin(E.t * 20)) * 2 * k, L, alt, { ax: .5, ay: 1 }); alvos.push({ id: 'cam', parede: true, x0: X - L * .4, x1: X + L * .4, y0: chaoY() - alt, y1: chaoY(), bate: (t, x, y) => { fagulha(x, y, k); som('batida', .4); } }); }
    const boca = (X + L * .30) / E.dens; for (const l of C.eventos.ls) { const come = mexe ? l.cx < boca : vai >= 1; if (come !== l.foi) { l.foi = come; l.el.classList.toggle('comida', come); if (come && mexe && !E.saltou) { chove(X + L * .4, l.cy * E.dens, 3, 'faisca', k * 1.2, .8); if (Math.random() < .5) som('mastiga', .4); } } }
    const ls = C.eventos.ls, comeu = ls.filter(l => l.foi).length / Math.max(1, ls.length), ar = $('#arroto'), fala = mexe && comeu > .7 && X - L * .34 < M.W; if (fala) ar.style.transform = `translate(${lim((X - L * .46) / E.dens - ar.offsetWidth, 8, innerWidth - ar.offsetWidth - 14).toFixed(0)}px,${((chaoY() - alt * .84) / E.dens).toFixed(0)}px)`; ar.classList.toggle('on', fala);
    M.fx.troca = [...TINTA.slice(0, 3), Math.max(1 - tre(p, .655, .665), tre(p, .978, 1))]; }, fora() { $('#arroto').classList.remove('on'); C.eventos.ls.forEach(l => { l.foi = false; l.el.classList.remove('comida'); }); } }; }

// ---------- 8. os três
{ const G = [{ t: 'nico', n: 'NICO', f: '#2456d8', c: '#5b8cff', e: '#12307f' }, { t: 'mika', n: 'MIKA', f: '#e8418c', c: '#ff86ba', e: '#93164f' }, { t: 'davi', n: 'DAVI', f: '#1f9a55', c: '#58d98c', e: '#0c5730' }]; G.forEach(g => { g.ff = cor(g.f); g.cc = cor(g.c); });
  C.trio = { pista: 0, fundo: TINTA, desenha(p) {
    const W = M.W, H = M.H, k = K(), alto = RETRATO(), u = p < .205 ? -1 : (p - .205) / .27;
    if (p < .30) { const a = tre(p, .15, .28), z = (alto ? H / 380 : k * 1.03) * (1 + p * .5), c = comTremor({ z, x: 320 - E.px * 6, y: alto ? 200 : 180 + 4 }), m = mundo(c), res = Math.round(Math.sin(E.t * 1.8) * 1.4); if (!alto) prende(c); m(T.fundo, 0, 0, 0, 0); m(T.telas, 0, 0, 0, 0, { a: Math.floor(E.t * 9) % 11 ? 1 : .5 }); for (const [x, y] of [[80, 197], [585, 197]]) M.brilho(...naTela(c, x, y), 90 * z, GOSMA, .22); const f = 1 + a * .5;
      const cp = (t, x, y, d) => m(T[t], 0, 0, x + d, y, {}); if (alto) { const poe = (t, hx, hy, sx, sy, e) => M.fig(T[t], 0, 0, W * sx - hx * e, H * sy - hy * e, T[t].w * e, T[t].h * e), e = Math.min(W / 300, H / 560), ab = a * .16, bx = lim((M.W / M.H - .47) * .3, 0, .045); poe('davi', 124, 56, .20 - ab, .325 + bx - res / 400, e * 1.02); poe('nico', 158, 58, .80 + ab, .325 + bx + res / 400, e * 1.02); poe('mika', 150, 62, .47, .475 + bx, e * 1.16); } else { cp('davi', 20 - 40 * a, 60 + 4 - res, 0); cp('nico', 360 + 40 * a, 61 + 4 + res, 0); cp('mika', 190, 60 + 6, 0); } sombra(alto ? .62 : .5, alto ? .96 : .5, 0, 0, .8); M.fx.troca = [...TINTA.slice(0, 3), 1 - tre(p, 0, .03)]; }
    for (let j = 0; j < 3; j++) { const ent = freia(tre(u, j, j + .28)), sai = 0; if (ent <= 0 || sai >= 1 || (j < 2 && tre(u, j + 1, j + 1.28) >= 1)) continue; const g = G[j], b = Math.round(k * 9), dir = j % 2 ? -1 : 1, borda = dir > 0 ? W * (1 - ent) + W * sai * 1.2 : 0, larg = dir > 0 ? W - borda : W * ent; M.ret(borda, 0, larg, H, g.ff); for (let i = 0; i < Math.ceil(H / b); i++) { const l = (1 + Math.floor(acaso(i + j * 90) * 4)) * b; if (dir > 0) M.ret(borda - l, i * b, l + 1, b, g.ff); else M.ret(borda + larg - 1, i * b, l, b, g.ff); }
      const nasce = passa(tre(u, j + .08, j + .42)), t = T[g.t], s = (alto ? H / 520 : H / 400) * 1.04, cx = W * .5 + dir * (1 - nasce) * W * .8 + dir * sai * W * 1.2, lt = letreiro(g.n, g.e, null), dx = ((u - j) - .5) * W * .07; M.brilho(cx, H * .5, H * .7, g.cc, .55 * ent); placa(lt, W * .5 - dir * (1 - nasce) * W - dx * 1.6 + dir * sai * W * 1.5, H * (alto ? .29 : .43), Math.min(W * (alto ? 1.06 : .92), H * .82 * lt.w / lt.h), {}); const [tx, ty] = tremor(); M.fig(t, 0, 0, cx + dx + tx, H * (alto ? .985 : 1.0) + 12 * s + Math.round(Math.sin(E.t * 2 + j)) * s + ty, t.w * s, t.h * s, { ax: .5, ay: 1 }); const bate = idade('trio' + j, u > j + .3); if (bate >= 0 && bate < .05) { treme(5); onda(W / 2, H * .6, D(36), 1.4); som('carta', .8); } M.fx.vinheta = .2; M.fx.brilho = .3; sombra(.36, .66 * ent * (1 - sai)); }
    if (p > .97) M.fx.troca = [...TINTA.slice(0, 3), tre(p, .975, 1)]; } }; }

// ---------- 9. número zero
{ const MORDIDA = { x: 281, y: 259 }; C.zero = { pista: 0, fundo: TINTA, desenha(p) {
    const W = M.W, H = M.H, k = K(), alto = RETRATO(); if (p < .70) { const z0 = alto ? k * 1.0 : k * 1.03, de = { z: z0, x: alto ? 318 : 320, y: 180 }; if (!alto) prende(de); const t = tre(p, 0, .62) * .30 + corre(tre(p, .59, .70)) * .70, c = mergulha(t, de, MORDIDA, k * 46), m = mundo(c); m(T.cadeira_zero, 0, 0, 0, 0); sombra(.42, .5 * (1 - tre(p, .61, .67))); M.fx.vinheta = .5 + tre(p, .3, .62) * .9; M.fx.troca = [...TINTA.slice(0, 3), Math.max(1 - tre(p, 0, .03), tre(p, .67, .70))]; return; }
    const z = alto ? H / 400 : k * mis(1.22, 1.06, freia(tre(p, .70, 1))), c = comTremor({ z, x: alto ? 322 : 322 - E.px * 5, y: alto ? 170 : 172 }), m = mundo(c); if (!alto) prende(c); const pisca = Math.floor(E.t * 11) % 17 === 0 || Math.floor(E.t * 7) % 23 === 0; m(T.fita_solta, 0, 0, 0, 0, { cor: pisca ? [.35, .35, .35] : [.8, .8, .8] }); M.brilho(...naTela(c, 324, 86), 150 * z, [.2, 1, .45], pisca ? .05 : .22 + .06 * Math.sin(E.t * 3)); M.fx.vinheta = .9; M.fx.linhas = .5; M.fx.troca = [...TINTA.slice(0, 3), Math.max(1 - tre(p, .70, .72), 0)]; } }; }

// ---------- 10. baixar, 11. continue?, 12. fim
C.baixar = { pista: 1, fundo: cor('#1d0c0c'), desenha(p) { const alto = RETRATO(), z = K() * 1.08, c = prende(comTremor({ z, x: (alto ? 300 : 330) - E.px * 8, y: 186 - p * 10 - E.py * 4 })), m = mundo(c); m(T.lab_tarde, 0, 0, 0, 0); const [x, y] = naTela(c, 355, 128); M.brilho(x, y, 230 * z, [1, .55, .2], .34 + .03 * Math.sin(E.t)); for (let i = 0; i < 26; i++) { const f = (E.t * .035 * (1 + acaso(i)) + acaso(i + 8)) % 1; M.ret(M.W * ((acaso(i) + Math.sin(E.t * .3 + i) * .03 + f * .1) % 1), M.H * (1 - f), z * 1.2, z * 1.2, [1, .85, .5], .5 * Math.sin(f * 3.14)); } if (alto) sombra(1.3, .74); else sombra(.5, .5, .62, .86); } };
C.mural = { pista: 1, fundo: cor('#11152b'), desenha() { // o corredor à noite, com lâmpada ruim e um zumbi que volta para a aula
  const W = M.W, H = M.H, alto = RETRATO(), z = Math.max(W / 640, H / 336) * (alto ? 1.05 : 1.62), c = prende(comTremor({ z, x: alto ? 215 : 204 - E.px * 5, y: 336 }), 640, 336), m = mundo(c), mal = Math.floor(E.t * 11) % 19 === 0 || Math.floor(E.t * 7) % 31 === 0; m(T.corredor_a, 0, 0, 0, 0, { cor: mal ? [.36, .37, .5] : [.52, .53, .68] });
  [120, 323, 549].forEach((x, i) => M.brilho(...naTela(c, x, 48), 130 * z, [.75, .9, 1], i === 1 && mal ? .03 : .2)); const v = (E.t * 21 + 190) % 620 - 110; m(T.zumbis, Math.floor(E.t * 5) % 12, 1, v, 317, { ax: .4, ay: 1, cor: [.75, .76, .9] }); sombra(.4, .45, .5, .4, .5); } };
{ let bateu = -9; C.apoiar = { pista: 1, fundo: cor('#0d0a14'), tapa() { bateu = E.t; }, desenha(p) {
    const W = M.W, H = M.H, z = Math.max(W / 640, H / 336) * 1.12, c = comTremor({ z, x: 320 - E.px * 7, y: 168 }), m = mundo(c); m(T.fliperamas, 0, 0, 0, 0, { cor: [.42, .38, .55] }); sombra(.6, .7); const r = $('#maquina').getBoundingClientRect(), e = E.dens, cx = (r.x + r.width / 2) * e, pe = (r.bottom - 26) * e, t = T.f_mid_arcade, fw = t.w / t.cols, s = Math.min(r.width * e * 1.08 / fw, (r.height - 24) * e / t.h), b = E.t - bateu, liga = idade('ficha', r.top < innerHeight * .8 && r.bottom > 0), aceso = liga < 0 ? 0 : liga < .7 ? (Math.floor(liga * 16) % 3 ? 1 : .2) : 1;
    M.brilho(cx, pe - t.h * s * .55, t.h * s * .95, [1, .55, .2], .5 * aceso); M.brilho(cx, pe - t.h * s * .7, t.h * s * .4, AGUA, .3 * aceso); for (let q = 0; q < 4; q++) M.ret(cx - fw * s * (.4 - q * .05), pe - s * (2 - q), fw * s * (.8 - q * .1), s * 2, [0, 0, 0], .2); const am = b < .4 ? 1 + Math.sin(b * 34) * .09 * (1 - b / .4) : 1; M.fig(t, Math.floor(E.t * 8) % 8, 0, cx + (b < .3 ? (acaso(Math.floor(E.t * 40)) - .5) * 12 * s : 0), pe, fw * s * (2 - am), t.h * s * am, { ax: .5, ay: 1, cor: aceso > .5 ? null : [.3, .3, .4], mis: b < .07 ? [1, 1, 1, .8] : null });
    if (r.bottom > 0 && r.top < innerHeight) alvos.push({ id: 'maq', parede: true, x0: cx - fw * s * .4, x1: cx + fw * s * .4, y0: pe - t.h * s * .95, y1: pe, bate: () => tapa(false) }); M.fx.vinheta = .8; } }; }
C.fim = { pista: 1, fundo: TINTA, desenha(p) { const a = M.W / 2.4; for (let i = 0; i < 3; i++) for (let j = -1; j < 3; j++) M.fig(T.codigo, 0, 0, i * a, ((-p * M.H * .4 - E.t * D(6 + i * 3)) % (a * 1.5)) + j * a * 1.5, a * .8, a * .8 * T.codigo.h / T.codigo.w, { a: .07 }); M.fx.vinheta = .3; } };

// ================================================================ som: desligado até a pessoa querer
const SOM = { on: false, ctx: null, b: {}, quer: new Set() };
function som(nome, vol = .6) { if (!SOM.on || !SOM.ctx) return; const b = SOM.b[nome]; if (!b) return; const f = SOM.ctx.createBufferSource(), g = SOM.ctx.createGain(); f.buffer = b; f.playbackRate.value = .94 + Math.random() * .12; g.gain.value = vol * .5; f.connect(g).connect(SOM.ctx.destination); f.start(); }

// ================================================================ laço
let lugar = null, vh = 0, antes = 0, tique = 0, lento = 0, corte = 1, ultimoY = 0, curso = 1, pedido = 0;
function mede() {
  const w = innerWidth, h = $('#tela').clientHeight || innerHeight; vh = $('.palco').clientHeight || innerHeight; E.dens = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.3e6 / (w * h))) * corte; M.tamanho(Math.round(w * E.dens), Math.round(h * E.dens)); M.fx.bloco = Math.max(2, Math.round(K()));
  { const tv = $('.tv.meio'); C.jogo.z = h > w * 1.05 ? 1 : Math.max(w / tv.offsetWidth, vh / tv.offsetHeight) * 1.01; }
  cenas = $$('main > section').map(s => { const topo = s.offsetTop, alt = s.offsetHeight, solta = s.classList.contains('solta'); return { id: s.id, s, topo, alt, solta, curso: solta ? alt : alt - vh, C: C[s.id], de: $$('[data-de]', s).map(el => [el, +el.dataset.de, +el.dataset.ate]) }; }); curso = Math.max(1, document.body.scrollHeight - innerHeight);
  C.linha.cs ||= (() => { const cs = []; const anda = n => { for (const f of [...n.childNodes]) if (f.nodeType === 3) { const fr = document.createDocumentFragment(); for (const ch of f.textContent) { const s = document.createElement('span'); s.className = 'c'; s.textContent = ch; cs.push(s); fr.append(s); } f.replaceWith(fr); } else if (f.nodeType === 1 && !f.classList.contains('falta')) anda(f); }; anda($('#codigo code')); return cs; })();
  C.eventos.ls = $$('#lixo .l').map(el => { let x = el.offsetWidth / 2, y = el.offsetHeight / 2, e = el; while (e && !e.classList.contains('palco')) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { el, cx: x, cy: y, foi: el.classList.contains('comida') }; });
}
function escolhe(y) { let a = cenas[0]; for (const c of cenas) if (y >= c.topo - (c.solta ? vh * .5 : .5)) a = c; return a; }
function quadro(agora) {
  pedido = 0; if (document.hidden || M.perdido) return; const real = antes ? (agora - antes) / 1000 : .016, dt = Math.min(real, .1); antes = agora; passo(dt); if (!PARADO) pedido = requestAnimationFrame(quadro);
  if (real < .2) lento = dt > .026 ? lento + 1 : Math.max(0, lento - .3); if (lento > 45 && corte > .5) { corte *= .75; lento = 0; mede(); }   // PC fraco: desenha menor, nunca trava. Aba escondida (1 quadro por segundo) não conta
}
function sai() { const v = E.cena; if (!v) return; v.C.fora?.(); v.de.forEach(([el]) => el.classList.remove('on')); if (v.id === 'linha') $('#rubro').style.visibility = $('#virgula').style.visibility = 'hidden'; if (v.id === 'viloes') $$('.vilao,.balao').forEach(e => e.classList.remove('on')); E.cena = null; }
function passo(dt) {
  E.dt = dt; E.t += dt; const y = scrollY, dy = y - ultimoY; ultimoY = y; E.saltou = Math.abs(dy) > vh * 1.6; E.vel = persegue(E.vel, dy / Math.max(dt, .001), dt * 1000, 70); const cx = escolhe(y); if (cx !== E.cena) { sai(); E.cena = cx; cx.p = undefined; balas = []; } lugar = { id: cx.id, q: (y - cx.topo) / Math.max(1, cx.curso) };
  const alvo = lim((y - cx.topo + (cx.solta ? vh * .5 : 0)) / Math.max(1, cx.curso)); cx.p = cx.p === undefined || E.saltou || PARADO ? alvo : persegue(cx.p, alvo, dt * 1000, 95); const p = cx.p; E.P = lim(y / curso);
  E.px = persegue(E.px, E.rato ? E.mx / M.W * 2 - 1 : 0, dt * 1000, 180); E.py = persegue(E.py, E.rato ? E.my / M.H * 2 - 1 : 0, dt * 1000, 180); alvos = []; dona = null;
  M.comeca(cx.C.fundo); cx.C.desenha(p);
  // o Nico corre em cima da barra do semestre
  const h = nicoPista, esc = Math.max(D(1.4), Math.min(M.W / 640, M.H / 360) * .82), margem = 26 * esc; h.esc = esc; h.x = mis(margem + D(8), M.W - margem - D(8), E.P); h.y = chaoY(); const anda = Math.abs(E.vel) > 40; h.anim = E.P > .995 ? 'vence' : anda ? 'corre' : 'parado'; h.q = E.P > .995 ? E.t * 12 : anda ? (h.q + lim(Math.abs(E.vel) / 900, .5, 1.6) * dt * 15) : E.t * 7;
  if (cx.C.pista && !(cx.solta && (RETRATO() || innerHeight < 560) && E.P < .995) && !(cx.id === 'inicio' && E.t - E.entrou < 1.6)) { if (E.arma !== 'bazooka') h.arma = E.arma; else h.arma = 'bazooka'; const bug = cx.id === 'inicio' && C.inicio.perto && C.inicio.cc; const longe = E.t - E.clicou > 2.2 || !E.rato; if (E.rato) { h.mx = E.mx; h.my = E.my; } else { h.mx = h.x + (E.vel < -40 ? -1 : 1) * D(300); h.my = h.y - 30 * esc; } if (bug && longe && C.inicio.perto.x * C.inicio.cc.z - h.x < M.W * .62 && p < .4) { h.mx = C.inicio.perto.x * C.inicio.cc.z; h.my = h.y - 30 * esc; } heroi(h, false); if (E.preso) atira(h, E.mx, E.my); else if (bug && longe && h.mx - h.x < M.W * .62 && p < .4 && E.t - E.entrou > 3) atira(h, h.mx, h.my, true); dona = h; }
  balasAndam(); fagulhas(); for (let i = 0; i < 4; i++) { const o = ondas[i], v = o ? E.t - o.t : 9; const k = i * 4; if (o && v < .9 && v >= 0) { M.fx.onda[k] = o.x; M.fx.onda[k + 1] = o.y; M.fx.onda[k + 2] = v * o.v * M.H; M.fx.onda[k + 3] = o.f * (1 - v / .9) ** 2; } else M.fx.onda[k + 3] = 0; }
  // entre um bloco solto e outro, a troca é por trama
  const i = cenas.indexOf(cx); if (cx.solta) { const d = (y - cx.topo) / vh + .5; if (d < .2) { M.fx.troca = [TINTA[0], TINTA[1], TINTA[2], 1 - d / .2]; } } const prox = cenas[i + 1]; if (prox?.solta) { const d = (prox.topo - vh * .5 - y) / vh; if (d < .2) M.fx.troca = [TINTA[0], TINTA[1], TINTA[2], Math.max(M.fx.troca[3], 1 - d / .2)]; }
  M.termina(E.t); textos(cx, p); pista();
}
let contados = 0;
function textos(cx, p) { if (cx.id === 'baixar' && E.mortos && !contados) { contados = 1; $('#conta').textContent = 'Você já limpou a página. Agora falta o laboratório.'; } raiz.classList.toggle('solto', cx.solta && scrollY > cenas.find(c => c.solta).topo + 20); raiz.classList.toggle('leitura', cx.solta); raiz.classList.toggle('abertura', cx.id === 'inicio'); raiz.classList.toggle('claro', cx.id === 'nove' && p > .7 || cx.id === 'zero' && p < .70); for (const [el, de, ate] of cx.de) { const on = p >= de && p < ate; if (on !== el.classList.contains('on')) el.classList.toggle('on', on); } for (const c of cenas) if (c.solta) { const v = scrollY > c.topo - vh * .62; c.s.classList.toggle('entra', v); } }
const SEM = [['inicio', 'linha', '1º semestre. Só um erro.'], ['nove', 'nove', '2º semestre. O zumbi anda.'], ['eventos', 'eventos', '3º semestre. Tudo quebra.'], ['zero', 'zero', '4º semestre. Hora da chamada.']]; let cenaAntes = '';
function pista() { const marcos = SEM.map(([id]) => cenas.find(c => c.id === id).topo).concat(curso + 1), y = scrollY; $$('.pista i').forEach((el, i) => { const v = lim((y - marcos[i]) / (marcos[i + 1] - marcos[i])); el.style.setProperty('--v', v.toFixed(3)); }); if (E.cena.id !== cenaAntes) { const b = $('#semestre'), s = SEM.find(s => s[1] === E.cena.id); cenaAntes = E.cena.id; b.classList.remove('viu'); if (s && !E.saltou) { b.textContent = s[2]; void b.offsetWidth; b.classList.add('viu'); } } }

// ================================================================ mãos
function maos() {
  const tela = $('#tela'), pega = e => { E.mx = e.clientX * E.dens; E.my = e.clientY * E.dens; }; const livre = e => !e.target.closest?.('a,button,summary,details,dialog,.depois,.folha,.bilhete,video[controls]');
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { pega(e); E.rato = true; } }, { passive: true });
  addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button || !livre(e)) return; pega(e); E.rato = true; E.preso = true; E.clicou = E.t; if (dona) { dona.mx = E.mx; dona.my = E.my; atira(dona, E.mx, E.my); } });
  addEventListener('pointerup', () => { E.preso = false; }); addEventListener('blur', () => { E.preso = false; }); document.addEventListener('pointerleave', () => { E.rato = false; E.preso = false; });
  addEventListener('click', e => { if (e.pointerType === 'mouse' || !livre(e) || !e.clientX) return; pega(e); E.clicou = E.t; if (dona) { dona.mx = E.mx; dona.my = E.my; dona.prox = 0; atira(dona, E.mx, E.my); } });
  addEventListener('pointermove', () => { if (E.preso) E.clicou = E.t; }, { passive: true });
  $$('.carta').forEach(b => b.addEventListener('click', () => { E.carta = b.dataset.carta; $$('.carta').forEach(o => { o.classList.toggle('fica', o === b); o.classList.toggle('fora', o !== b); }); som('carta', .8); const c = cenas.find(c => c.id === 'cartas'), alvo = c.topo + c.curso * .60; setTimeout(() => { if (E.cena === c) scrollTo({ top: Math.max(scrollY, alvo), behavior: 'smooth' }); }, 420); }));
  // só teclado: o que está fora de cena também recebe foco, e a página vai até lá
  $$('.cena [data-de]').forEach(el => { if (!el.querySelector('a,button')) return; el.classList.add('foco'); el.addEventListener('focusin', () => setTimeout(() => { const c = cenas.find(c => c.s.contains(el)), de = +el.dataset.de, ate = Math.min(1, +el.dataset.ate), q = (scrollY - c.topo) / c.curso; if (q < de || q > ate) scrollTo({ top: c.topo + c.curso * (de + (ate - de) * .45), behavior: 'instant' }); })); }); // depois que o navegador já rolou do jeito dele
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { if (a.hasAttribute('data-abre')) return; const c = cenas.find(c => '#' + c.id === a.getAttribute('href')); if (!c) return; e.preventDefault(); const y = c.id === 'jogo' ? c.topo + c.curso * .25 : c.topo; scrollTo({ top: y, behavior: 'auto' }); history.replaceState(null, '', a.getAttribute('href')); c.s.querySelector('h1,h2,button')?.focus?.({ preventScroll: true }); }));
}
let creditos = 0; function tapa(real = true) { creditos++; C.apoiar.tapa(); const c = $('#credito'); c.textContent = creditos < 4 ? `CRÉDITO ${creditos}` : creditos < 10 ? 'NÃO DÊ TAPAS!' : 'ELA GOSTOU DE VOCÊ'; const r = $('#maquina').getBoundingClientRect(); chove((r.x + r.width / 2) * E.dens, (r.y + r.height * .45) * E.dens, creditos < 5 ? 9 : 4, 'commit', K() * .9); treme(2.4); som('ficha', .7); }

// ================================================================ página
function pagina(comFilme) {
  $$('[data-baixa]').forEach(b => b.addEventListener('click', () => { $('#antes').hidden = true; const d = $('#depois'); d.hidden = false; if (comFilme) mede(); if (b.getAttribute('href') !== '#baixar') $('#baixar').scrollIntoView(); setTimeout(() => d.focus({ preventScroll: true }), 60); }));   // no site publicado o href é o do arquivo, e este mesmo clique o traz
  // levar o link do celular para o PC. A janela com o endereço é para o navegador de dentro do Instagram e do TikTok, que não tem o botão de compartilhar
  const leva = $('#leva'), copiador = $('#copia-link'), CASA = location.href.split(/[?#]/)[0], LINK = CASA + '?de=celular#baixar', FRASE = 'Bug Shot, jogo de tiro grátis para Windows. Abra no computador:';
  $('#o-link').textContent = CASA.replace(/^https?:\/\//, '').replace(/\/$/, ''); $('#zap').href = 'https://wa.me/?text=' + encodeURIComponent(FRASE + ' ' + LINK);
  $$('[data-manda]').forEach(b => b.addEventListener('click', async () => { if (window.PREVIA) { b.dataset.texto ||= b.textContent; b.textContent = 'Ainda é prévia'; setTimeout(() => { b.textContent = b.dataset.texto; }, 2600); return; } try { if (!navigator.share) throw 0; await navigator.share({ title: 'Bug Shot', text: FRASE, url: LINK }); } catch (x) { if (x?.name !== 'AbortError' && !leva.open) { copiador.textContent = 'Copiar o link'; leva.showModal(); } /* AbortError: a pessoa desistiu */ } }));
  copiador.addEventListener('click', async () => { let foi = true; try { await navigator.clipboard.writeText(LINK); } catch { const t = Object.assign(document.createElement('textarea'), { value: LINK, readOnly: true }); t.style.cssText = 'position:fixed;opacity:0'; leva.append(t); t.select(); try { foi = document.execCommand('copy'); } catch { foi = false; } t.remove(); } copiador.textContent = foi ? 'Copiado!' : 'Segure o dedo no endereço'; });
  $('#fecha-leva').addEventListener('click', () => leva.close()); leva.addEventListener('click', e => { if (e.target === leva) leva.close(); });
  $$('[data-abre]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const d = $(a.getAttribute('href')); d.open = true; if (comFilme) mede(); d.scrollIntoView({ block: 'center' }); d.querySelector('summary').focus({ preventScroll: true }); }));
  const calma = () => { guarda.poe('movimento', comFilme ? 'nao' : 'sim'); location.reload(); }; $$('[data-calma]').forEach(b => b.addEventListener('click', calma));
  { const d = $('#trailer'), v = $('#filminho'), fecha = () => { v.pause(); if (d.open) d.close(); if (SOM.on && SOM.ctx) SOM.ctx.resume(); }; $$('[data-trailer]').forEach(b => b.addEventListener('click', () => { if (SOM.ctx) SOM.ctx.suspend(); d.showModal(); v.play().catch(() => {}); })); $('#fecha-trailer').addEventListener('click', fecha); d.addEventListener('close', fecha); d.addEventListener('click', e => { if (e.target === d) fecha(); }); }
  $('#copia')?.addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('https://livepix.gg/bigwesley'); b.textContent = 'Copiado!'; } catch { b.textContent = 'livepix.gg/bigwesley'; } });
  $$('#fichas button').forEach(b => b.addEventListener('click', () => { $$('#fichas button').forEach(o => { o.classList.toggle('on', o === b); o.setAttribute('aria-pressed', o === b); }); const n = b.dataset.n, v = $('#volta'); v.classList.remove('valeu'); v.replaceChildren('Abre a página do LivePix. Lá, digite ', Object.assign(document.createElement('b'), { textContent: n === '0' ? 'o valor que quiser' : b.querySelector('b').textContent }), '.'); if (comFilme) { const r = b.getBoundingClientRect(); chove((r.x + r.width / 2) * E.dens, r.y * E.dens, Math.max(3, +b.dataset.n * 3), 'commit', K() * .8, .8); som('ficha', .6); } }));
  if (comFilme) { $('#maquina').addEventListener('click', () => tapa()); $('#tapa').addEventListener('click', () => { const r = $('#maquina').getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) $('#maquina').scrollIntoView({ block: 'center' }); tapa(); }); }
  let foi = 0; $('#livepix').addEventListener('click', () => { foi = Date.now(); }); const volta = () => { if (!foi || document.hidden || Date.now() - foi < 4000) return; foi = 0; $('#volta').textContent = 'Voltou! Se a ficha caiu, valeu demais.'; $('#volta').classList.add('valeu'); $('#nota').textContent = 'Nota: dez.'; if (comFilme) tapa(); }; addEventListener('focus', volta); document.addEventListener('visibilitychange', volta);
  const qr = $('#qr'), x = qr.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 37, 37); x.fillStyle = '#0b0818'; MED.qr.forEach((l, j) => [...l].forEach((v, i) => { if (v === '1') x.fillRect(i + 4, j + 4, 1, 1); }));
  if (!comFilme) { $$('.tv video').forEach(v => { v.controls = true; v.preload = 'metadata'; }); $$('.carta').forEach(b => { b.disabled = true; }); }
  const mv = $('#movimento'); mv.textContent = comFilme ? 'Movimento: ligado' : 'Movimento: desligado'; mv.addEventListener('click', calma);
  const s = $('#som'); if (!comFilme) s.hidden = true; s.addEventListener('click', async () => { SOM.on = !SOM.on; s.setAttribute('aria-pressed', SOM.on); s.firstElementChild.textContent = SOM.on ? 'Som ligado' : 'Som'; if (SOM.ctx) SOM.on ? SOM.ctx.resume() : SOM.ctx.suspend(); if (SOM.on && !SOM.ctx) { SOM.ctx = new AudioContext(); for (const n of ['pistola', 'compilador', 'bazuca', 'estouro', 'estourao', 'queda', 'batida', 'vidro', 'tecla', 'erro', 'nivel', 'carta', 'ficha', 'rugido', 'luz', 'mastiga', 'musica']) (window.SONS ? Promise.resolve(Uint8Array.from(atob(window.SONS[n]), c => c.charCodeAt(0)).buffer) : fetch(`som/${n}.mp3`).then(r => r.arrayBuffer())).then(b => SOM.ctx.decodeAudioData(b)).then(b => { SOM.b[n] = b; if (n === 'musica') { const f = SOM.ctx.createBufferSource(), g = SOM.ctx.createGain(); f.buffer = b; f.loop = true; g.gain.value = .34; f.connect(g).connect(SOM.ctx.destination); f.start(); } }).catch(() => {}); } });
  document.addEventListener('visibilitychange', () => { if (SOM.ctx) document.hidden || !SOM.on ? SOM.ctx.suspend() : SOM.ctx.resume(); });
  if (comFilme) addEventListener('festa', e => { const r = e.detail.getBoundingClientRect(); chove((r.x + r.width / 2) * E.dens, r.y * E.dens, 16, 'commit', K() * .8, .8); som('ficha', .6); });   // o placar subiu ou chegou um recado
  // a contagem do fliperama
  const n = $('#contagem'); let v = 9, vendo = false; /* conta até 8 e desiste: não é pressão, é piada */ if (comFilme) { new IntersectionObserver(es => { vendo = es[0].isIntersecting; }, { threshold: .4 }).observe($('.continue')); setInterval(() => { if (!vendo || document.hidden || v < 8) return; v--; n.textContent = v < 8 ? '' : v; if (v < 8) { n.className = 'calma'; n.append('Sem', document.createElement('br'), 'pressa.'); } som('tecla', .3); }, 900); }
}
const ARQ = { crash: [1, 1], cacos: [7, 1], nico_corpo: [12, 5], braco_pistol: [31, 3], braco_compiler: [31, 3], braco_bazooka: [31, 3], clarao: [31, 6], drones: [12, 1], drones_morre: [8, 1], comuns: [12, 3], comuns_morre: [12, 3], zumbis: [12, 3, 1], zumbis_morre: [12, 3], bala: [1, 1], foguete: [1, 1], faisca: [4, 1], gosma: [6, 1], commit: [2, 1], estouro_p: [11, 1], estouro_m: [12, 1], estouro_g: [12, 1] };
const ARQ2 = { fuga_fundo: [1, 1], drone: [1, 1, 1], lab_b: [1, 1], zumbi_re: [1, 1], zumbinho: [1, 1], f_mid_printer: [8, 1], f_mid_router: [8, 1], f_mid_vending: [8, 1], f_mid_arcade: [8, 1], f_boss1: [8, 1], f_boss2: [8, 1], f_boss3: [8, 1], corredor_a: [1, 1], elevador_fundo: [1, 1], elevador_frente: [1, 1], coletor: [4, 1], fundo: [1, 1], telas: [1, 1], nico: [1, 1], mika: [1, 1], davi: [1, 1], cadeira_zero: [1, 1], fita_solta: [1, 1], lab_tarde: [1, 1], fliperamas: [1, 1] };
const abre = n => new Promise((ok, ko) => { const i = new Image(), a = n === 'zumbi_re' ? 'zumbi_re_limpo' : n; i.onload = () => ok(i); i.onerror = () => ko(new Error('arte ' + a)); i.src = (window.ARTES && window.ARTES[a]) || `img/${a}.webp`; });
async function carrega(lista) { await Promise.all(Object.entries(lista).map(async ([n, [c, l, r]]) => { const i = await abre(n); await i.decode?.().catch(() => {}); T[n] = M.textura(i, c, l, !!r); })); }
function codigoDeFundo() { const c = document.createElement('canvas'); c.width = 640; c.height = 900; const x = c.getContext('2d'); x.font = '500 21px "Roboto Mono"'; x.fillStyle = '#8f86ff'; ['class Zumbi : Inimigo', '{', '    int vida = 3;', '    bool faminto = true;', '', '    void Andar(float dt)', '    {', '        x += velocidade * dt;', '        if (x > parede)', '            Virar();', '    }', '', '    void Morder(Aluno a)', '    {', '        a.vida--;', '        // TODO: pedir desculpa', '    }', '', '    void Morrer()', '    {', '        // funciona, não mexer', '        Soltar(commits);', '        Sumir();', '    }', '}'].forEach((l, i) => x.fillText(l, 6, 34 + i * 35)); return M.textura(c, 1, 1, true); }

async function liga() {
  const curto = () => { const f = innerHeight > innerWidth * 1.05 ? .7 : 1; $$('.cena').forEach(s => s.style.setProperty('--h', (1 + (s.dataset.h - 1) * f).toFixed(3))); }; curto(); addEventListener('resize', curto); if (PARADO) raiz.classList.add('parado'); $$('[data-letras]').forEach(letras);
  await Promise.all([document.fonts.load('200px "Jersey 10"'), document.fonts.load('700 40px "Roboto Mono"'), carrega(ARQ)]).catch(e => { console.error(e); throw e; }); T.codigo = codigoDeFundo(); const resto = carrega(ARQ2); if (PARADO || scrollY > innerHeight || location.hash) await resto; else { M.pronto = resto; }
  raiz.classList.remove('espera'); mede(); let larg = innerWidth; addEventListener('resize', () => { const a = lugar; mede(); if (!a || innerWidth === larg) return; larg = innerWidth; const c = cenas.find(c => c.id === a.id); scrollTo({ top: c.topo + c.curso * a.q, behavior: 'instant' }); ultimoY = scrollY; }); new ResizeObserver(() => { if (Math.abs(document.body.scrollHeight - innerHeight - curso) > 4) mede(); }).observe(document.body); maos(); E.entrou = E.t; await (PARADO ? 0 : resto);
  if (PARADO) return confere(); E.entrou = E.t; ultimoY = scrollY; if (scrollY > innerHeight * .5) E.entrou -= 9; document.addEventListener('visibilitychange', () => { antes = 0; if (!document.hidden && !pedido) pedido = requestAnimationFrame(quadro); }); pedido = requestAnimationFrame(quadro);
  if (location.hash) $(`a[href="${CSS.escape ? '#' + CSS.escape(location.hash.slice(1)) : location.hash}"]`)?.click();
}
function confere() { // ?cena=linha&q=.6[&t=4][&idade=.3][&aquece=90][&mx=.5&my=.5]: um quadro parado
  const id = url.get('cena') || 'inicio', c = cenas.find(c => c.id === id), q = +(url.get('q') ?? 0); scrollTo(0, url.has('p') ? +url.get('p') * curso : c.topo - (c.solta ? 0 : 0) + (c.solta ? q * vh : c.curso * q)); ultimoY = scrollY; E.t = +(url.get('t') || 6); E.entrou = E.t - (+url.get('ti') || 6); if (url.has('mx')) { E.rato = true; E.mx = +url.get('mx') * M.W; E.my = +url.get('my') * M.H; E.clicou = E.t; } if (url.has('carta')) E.carta = url.get('carta'); if (url.has('tiro')) E.preso = true;
  const n = +(url.get('aquece') || 0); for (let i = 0; i < n; i++) { E.clicou = url.has('tiro') ? E.t : E.clicou; passo(1 / 30); } passo(1 / 60); document.getAnimations().forEach(a => { try { a.finish(); } catch { /* laço sem fim */ } }); document.title = 'pronto';
  window.PASSO = passo; window.ANDA = (de, ate, n, dt = 1 / 60) => { PARADO = false; for (let i = 1; i <= n; i++) { scrollTo(0, (de + (ate - de) * i / n) * curso); passo(dt); } PARADO = true; return (scrollY / curso).toFixed(4) + ' ' + E.cena.id + ' ' + E.cena.p.toFixed(3) + ' bugs ' + E.mortos; };
  window.VE ||= s => { url = new URLSearchParams(s); for (const k in marcas) delete marcas[k]; pos = []; balas = []; ondas.length = 0; sacode.t = -9; Object.assign(E, { carta: null, rato: false, preso: false, clicou: -9, arma: 'pistol', tiros: 1, fura: false, leque: false }); sai(); confere(); return `${E.cena.id} ${E.cena.p.toFixed(3)}`; };
}
const quer = raiz.classList.contains('filme');
if (quer) { try { M = Motor($('#tela')); } catch (e) { console.error(e); M = null; } }
if (quer && !M) raiz.classList.remove('filme', 'espera');
pagina(!!M); if (M) liga().catch(e => { console.error(e); raiz.classList.remove('filme', 'espera'); });
})();
