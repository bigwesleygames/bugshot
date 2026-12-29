(() => {
'use strict'; const M = {};
M.medidas = (() => {
/* medidas da arte, geradas por arte_bonecos.py: não edite à mão */
const MED = {"zumbi":{"w":44,"h":64,"n":12,"l":3,"cx":16,"cy":32},"zumbi_x":{"w":83,"h":64,"n":12,"l":3,"cx":61,"cy":32},"robo":{"w":39,"h":58,"n":12,"l":3,"cx":14,"cy":27},"robo_x":{"w":75,"h":63,"n":12,"l":3,"cx":58,"cy":27},"mini":{"w":19,"h":31,"n":12,"l":2,"cx":10,"cy":10},"mini_x":{"w":27,"h":37,"n":8,"l":2,"cx":13,"cy":16},"boca":{"w":40,"h":40,"n":12,"l":2,"cx":25,"cy":15},"boca_x":{"w":62,"h":48,"n":12,"l":2,"cx":39,"cy":24},"torre":{"w":46,"h":62,"n":12,"l":3,"cx":19,"cy":22},"torre_x":{"w":100,"h":62,"n":12,"l":3,"cx":47,"cy":22},"guarda":{"w":51,"h":54,"n":12,"l":2,"cx":16,"cy":18},"guarda_x":{"w":83,"h":55,"n":12,"l":2,"cx":53,"cy":19},"dourado":{"w":42,"h":38,"n":12,"l":1,"cx":22,"cy":17},"dourado_x":{"w":46,"h":36,"n":8,"l":1,"cx":23,"cy":15},"drone":{"w":48,"h":46,"n":12,"l":1,"cx":23,"cy":18},"drone_x":{"w":49,"h":53,"n":8,"l":1,"cx":23,"cy":28},"nulo":{"w":47,"h":54,"n":12,"l":1,"cx":23,"cy":22},"nulo_x":{"w":51,"h":56,"n":8,"l":1,"cx":23,"cy":28},"estagiario":{"w":26,"h":19,"n":6,"l":1,"cx":14,"cy":11},"cano":{"pistola":[[21.3,-16.5],[22.0,-17.5],[22.7,-18.6],[23.3,-20.7],[22.8,-21.9],[23.2,-23.1],[23.5,-24.4],[23.7,-25.7],[23.7,-27.0],[22.7,-28.2],[22.5,-30.5],[22.2,-31.8],[21.9,-33.0],[21.4,-34.2],[20.8,-35.3],[21.1,-37.4],[21.3,-38.4],[20.5,-39.4],[20.5,-40.3],[20.5,-41.0],[20.4,-41.7],[20.3,-42.3],[20.1,-43.8],[18.9,-44.2],[18.6,-44.5],[18.3,-44.7],[17.0,-44.7],[15.8,-44.7],[15.5,-44.5],[14.2,-44.2],[13.0,-43.9]],"compilador":[[21.9,-6.6],[23.5,-8.0],[25.0,-9.5],[26.4,-12.1],[26.6,-13.9],[27.7,-15.7],[28.6,-17.6],[29.3,-19.6],[29.9,-21.7],[29.3,-23.8],[29.4,-26.9],[29.4,-29.1],[28.3,-31.2],[28.9,-33.3],[28.3,-35.4],[28.6,-38.4],[28.7,-40.3],[27.6,-42.2],[27.4,-43.9],[27.0,-45.5],[26.5,-47.0],[25.9,-48.4],[25.1,-50.6],[23.3,-51.7],[22.4,-52.6],[21.4,-53.3],[19.3,-53.9],[17.2,-54.3],[16.1,-54.4],[13.9,-54.4],[11.8,-54.3]],"bazuca":[[25.6,-3.5],[25.8,-4.9],[26.9,-7.3],[27.8,-8.8],[27.6,-11.4],[28.3,-13.1],[27.9,-14.8],[28.2,-17.5],[28.5,-19.3],[27.5,-22.1],[27.4,-23.9],[26.2,-26.7],[25.8,-28.4],[25.3,-31.1],[24.6,-32.8],[24.7,-34.3],[24.8,-35.8],[23.7,-37.3],[23.5,-38.6],[23.1,-40.8],[22.7,-41.9],[22.2,-42.8],[21.6,-43.6],[19.9,-44.3],[19.2,-44.9],[18.5,-45.2],[16.7,-45.5],[14.9,-45.5],[14.1,-45.4],[12.3,-45.2],[10.6,-44.8]],"modem":[[23.1,-4.4],[24.6,-5.6],[26.0,-7.0],[27.2,-8.4],[27.4,-10.0],[28.3,-11.6],[29.2,-13.4],[29.8,-16.1],[30.4,-18.0],[29.7,-19.9],[29.9,-21.8],[29.9,-23.7],[29.8,-25.6],[29.5,-28.5],[29.0,-30.3],[29.4,-32.2],[29.6,-33.9],[28.6,-35.6],[28.6,-37.1],[28.4,-39.6],[28.0,-41.0],[27.6,-42.2],[27.0,-43.4],[25.4,-44.3],[24.6,-45.2],[23.9,-45.8],[22.0,-46.4],[20.1,-46.7],[19.2,-46.9],[17.3,-46.9],[15.4,-46.8]]}};

return { MED };
})();
M.regra = (() => {
/* Bug Shot, desafio dos 60 segundos: as regras.
   Aqui não se desenha nem se toca nada: a mesma conta roda no celular e nos testes. O que acontece vira aviso, e o desenho lê os avisos.
   Medidas em pixels da arte. x = 0 é o meio do prédio; y = 0 é o chão do térreo, e para cima é negativo. */

const AND = 84, LADO = 128, FIM_X = 176, SAIDA = -344, SEGUNDOS = 60, MORDIDA = 2;

/** hw = meia largura, alt = altura do corpo, voa = não pisa no chão. */
const BICHOS = {
  zumbi:   { vida: 1,   vel: 31, hw: 11, alt: 56 },
  robo:    { vida: 2,   vel: 38, hw: 11, alt: 52 },
  mini:    { vida: .6,  vel: 47, hw: 9,  alt: 25 },
  boca:    { vida: 1.4, vel: 74, hw: 14, alt: 30 },
  torre:   { vida: 8,   vel: 26, hw: 12, alt: 60 },
  guarda:  { vida: 13,  vel: 21, hw: 15, alt: 50 },
  dourado: { vida: 7,   vel: 80, hw: 11, alt: 32 },
  drone:   { vida: 1.4, vel: 60, hw: 14, alt: 30, voa: true },
  nulo:    { vida: 2.2, vel: 33, hw: 12, alt: 44, voa: true },
};

/** O professor pediu cinco. Cada zero a mais no código é uma etapa: ate = quando ela acaba (no relógio), alvo = quantos ficam no prédio, ritmo = quantos saem da tela por segundo. */
const ETAPAS = [
  { zumbis: 5,     ate: 50, alvo: 5,   ritmo: 1.5, vida: 1,    corre: 1,    tipos: { zumbi: 1 } },
  { zumbis: 50,    ate: 39, alvo: 26,  ritmo: 4.5, vida: 1.2,  corre: 1.08, tipos: { zumbi: 6, mini: 4 } },
  { zumbis: 500,   ate: 27, alvo: 52,  ritmo: 10,  vida: 1.7,  corre: 1.15,tipos: { zumbi: 5, mini: 4, robo: 4, boca: 1.3, drone: .5 } },
  { zumbis: 5000,  ate: 13, alvo: 84,  ritmo: 18,  vida: 2.7,  corre: 1.28, tipos: { zumbi: 5, mini: 5, robo: 5, boca: 1.5, drone: .7, nulo: .35, torre: .5 } },
  { zumbis: 50000, ate: 0,  alvo: 112, ritmo: 30,  vida: 4,    corre: 1.42, tipos: { zumbi: 5, mini: 7, robo: 5, boca: 1.6, drone: .8, nulo: .4, torre: .6, guarda: .3 } },
];
/** As telas do prédio. A horda começa no monitor do telhado; a cada zero, mais telas acendem e também soltam bugs. x, y = embaixo do vidro; w = largura dele; parte = fatia da horda que sai por ela. */
const PORTAS = [
  { x: 0,    y: SAIDA, w: 78, h: 49, andar: 3, desde: 0, parte: 0 },
  { x: -107, y: -201,  w: 28, h: 25, andar: 2, desde: 2, parte: .14 }, { x: 91, y: -201, w: 28, h: 25, andar: 2, desde: 2, parte: .14 },
  { x: -7,   y: -117,  w: 34, h: 34, andar: 1, desde: 3, parte: .10 }, { x: 65, y: -117, w: 34, h: 34, andar: 1, desde: 3, parte: .06 }, { x: -84, y: -117, w: 34, h: 34, andar: 1, desde: 3, parte: .05 },
  { x: -80,  y: -48,   w: 34, h: 22, andar: 0, desde: 4, parte: .025 }, { x: 110, y: -48, w: 20, h: 22, andar: 0, desde: 4, parte: .025 },
];
const VIDRO = .26;           // enquanto está dentro do vidro, ninguém acerta
const DOURADOS = [44, 24];   // com quantos segundos no relógio passa cada ladrão dourado

const ARMAS = {
  pistola:    { cada: .235, dano: 1,    vel: 640 },
  compilador: { cada: .088, dano: .85,  vel: 760 },
  bazuca:     { cada: .54,  dano: 4.5,    vel: 430, raio: 42 },
  modem:      { cada: .56,  dano: 1.1,  vel: 340 },
};

/** As cartas têm o nome e o desenho do jogo. max = quantas dá para juntar. */
const CARTAS = {
  multi:   { max: 3, peso: 10 },
  pierce:  { max: 3, peso: 10 },
  rate:    { max: 3, peso: 10 },
  damage:  { max: 3, peso: 9 },
  blast:   { max: 2, peso: 8 },
  bounce:  { max: 2, peso: 7 },
  intern:  { max: 2, peso: 7 },
  shield:  { max: 1, peso: 5 },
  overtime:{ max: 2, peso: 5 },
  compilador: { arma: true }, bazuca: { arma: true }, modem: { arma: true },
  m_fork:  { junta: ['multi', 'pierce'] },
  m_rocket:{ junta: ['compilador', 'blast'] },
};
const PRECO = [5, 38, 90, 175, 310, 540, 880, 1350, 2050, 3000, 4300];   // com quantos zumbis no chão vem cada carta
const PRAZO = [9, 16, 24, 32, 40, 48];                                   // e com quantos segundos de prova ela vem de qualquer jeito: quem está indo mal também recebe ajuda

const lim = (v, a, b) => (v < a ? a : v > b ? b : v);
/** Sorteio com semente: a mesma semente dá a mesma partida. */
function sorte(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function nova({ semente = (Math.random() * 4294967296) >>> 0 } = {}) {
  return {
    semente, r: sorte(semente), tempo: SEGUNDOS, jogado: 0, etapa: 0, mortos: 0, mordidas: 0, id: 0, fim: false, lento: 0,
    bugs: [], balas: [], bombas: [], avisos: [], conta: 0, saiu: 0, dourados: 0,
    mira: { x: 60, y: -120, atira: false }, ang: -Math.PI / 4, lado: 1, espera: .3, tiros: 0, invul: 0, dor: 0,
    arma: 'pistola', armas: ['pistola'], p: {}, cartas: 0, extra: 0, mesa: null, escudo: 0, ajudantes: [], maiorGolpe: 0, golpe: 0, golpeAte: 0,
  };
}
const nivel = (e, k) => e.p[k] || 0;
const avisa = (e, k, o) => { if (e.avisos.length < 900) e.avisos.push({ k, ...o }); };

// ---------------------------------------------------------------- quem sai da tela
function escolheTipo(e, tipos) { let soma = 0; for (const k in tipos) soma += tipos[k]; let v = e.r() * soma; for (const k in tipos) { v -= tipos[k]; if (v <= 0) return k; } return 'zumbi'; }
function nasce(e, tipo) {
  const et = ETAPAS[e.etapa]; let p = 0;
  if (tipo !== 'dourado' && tipo !== 'drone') { let v = e.r(); for (let i = 1; i < PORTAS.length; i++) if (PORTAS[i].desde <= e.etapa && (v -= PORTAS[i].parte) < 0) { p = i; break; } }
  const o = PORTAS[p]; if (o.andar === 0) tipo = 'mini'; else if (o.andar < 3 && (tipo === 'torre' || tipo === 'guarda')) tipo = 'zumbi';
  const c = BICHOS[tipo], x = o.x + (e.r() - .5) * (p ? 6 : o.w), sai = p ? (e.r() < .5 ? -1 : 1) : x < 0 ? -1 : 1;
  const n = { id: ++e.id, tipo, v: Math.floor(e.r() * 3), porta: p, x, y: o.y, vx: 0, vy: 0, andar: o.andar, lado: sai, pulo: sai * (p ? 8 + e.r() * 34 : 60 + e.r() * 110), volta: e.r() < .24, vel: c.vel * et.corre * (.82 + e.r() * .36), vida: c.vida * (tipo === 'dourado' ? 1 + e.etapa * .7 : et.vida), hw: c.hw, alt: c.alt, voa: !!c.voa, f: e.r() * 12, idade: 0, dor: 0, tonto: 0, emp: 0, para: 13 + e.r() * 9, beira: 101 + e.r() * 17, meio: (e.r() - .5) * 22, prof: e.r(), fase: e.r() * 6.28, morde: 0 };
  if (c.voa) { n.y -= 14; if (tipo === 'drone' && e.r() < .6) { n.porta = -1; n.x = (e.r() < .5 ? -1 : 1) * (LADO + 34); n.y = -90 - e.r() * 230; } }
  e.bugs.push(n); avisa(e, 'nasceu', { b: n }); return n;
}
function solta(e, dt) {
  const et = ETAPAS[e.etapa];
  if (e.etapa === 0) { if (e.saiu < et.alvo) { e.conta += dt * et.ritmo; if (e.conta >= 1) { e.conta -= 1; e.saiu++; nasce(e, 'zumbi'); } } return; }
  const falta = et.alvo - e.bugs.length; if (falta > 0) e.conta += dt * et.ritmo * (1 + 5 * (falta / et.alvo) ** 2); else e.conta = Math.min(e.conta, 1);
  while (e.conta >= 1 && e.bugs.length < et.alvo) { e.conta -= 1; e.saiu++; nasce(e, escolheTipo(e, et.tipos)); }
  if (e.dourados < DOURADOS.length && e.tempo < DOURADOS[e.dourados]) { e.dourados++; nasce(e, 'dourado'); }
}

// ---------------------------------------------------------------- como cada um anda
const chao = b => -AND * b.andar;
function anda(e, b, dt) {
  b.idade += dt; if (b.dor > 0) b.dor -= dt;
  if (b.emp) { b.x = lim(b.x + b.emp * dt, -LADO + 6, LADO - 6); b.emp *= Math.exp(-dt * 7); if (Math.abs(b.emp) < 6) b.emp = 0; }
  if (b.tonto > 0) { b.tonto -= dt; if (!b.vy && !b.voa) return; }
  if (b.voa) {
    const ax = 0, ay = -34, dx = ax - b.x, dy = ay - b.y, d = Math.hypot(dx, dy) || 1, v = b.vel * (b.idade < .4 ? .5 : 1), o = b.tipo === 'drone' ? Math.sin(b.idade * 3.1 + b.fase) * 46 : Math.sin(b.idade * 2 + b.fase) * 14;
    if (b.tonto <= 0) { b.vx = dx / d * v - dy / d * o * (d > 60 ? 1 : .2); b.vy = dy / d * v + dx / d * o * (d > 60 ? .5 : .1); }
    b.x += b.vx * dt; b.y += b.vy * dt; b.lado = dx < 0 ? -1 : 1; b.f += dt * 14; if (d < 24) morde(e, b); return;
  }
  if (b.porta >= 0 && b.idade < VIDRO) return;
  const y = chao(b);
  if (b.y < y - .01) {
    b.vy += 640 * dt; b.y += b.vy * dt; if (b.pulo) b.x = lim(b.x + b.pulo * dt, b.andar === 3 ? -92 : -LADO + 9, b.andar === 3 ? 92 : LADO - 9);
    if (b.y >= y) { b.y = y; b.vy = 0; avisa(e, 'pisou', { x: b.x, y }); if (b.andar === 0 || b.andar === 2) b.lado = b.x < 0 ? 1 : -1; else if (b.pulo) b.lado = (b.x < 0 ? -1 : 1) * (b.volta ? -1 : 1); b.pulo = 0; }
    return;
  }
  b.f += dt * b.vel * .30;
  if (b.andar === 3 || b.andar === 1) { b.x += b.lado * b.vel * dt; if (Math.abs(b.x) > b.beira && b.x * b.lado > 0) desce(b); }        // do meio para as pontas
  else if (b.andar === 2) { b.x += b.lado * b.vel * dt; if (b.lado > 0 ? b.x >= b.meio : b.x <= b.meio) { desce(b); b.lado = e.r() < .5 ? -1 : 1; b.pulo = b.lado * (90 + e.r() * 90); } }   // das pontas para o buraco do meio, e de lá um salto para o lado: senão, bastava o dedo parado apontando para cima
  else if (b.tipo === 'dourado') { b.x += b.lado * b.vel * dt; if (Math.abs(b.x) > LADO + 24) { b.foi = true; avisa(e, 'fugiu', { x: b.x, y: b.y }); } }
  else if (Math.abs(b.x) > b.para) b.x += (b.x < 0 ? 1 : -1) * b.vel * dt; else { b.lado = b.x < 0 ? 1 : -1; b.f += dt * 4; morde(e, b); }
}
const desce = b => { b.andar--; b.vy = 20; };
function morde(e, b) {
  if (e.invul > 0 || b.tipo === 'dourado') return;
  if (e.escudo >= 1) { e.escudo = 0; e.invul = 1; avisa(e, 'escudo', {}); empurra(e, 230); return; }
  e.mordidas++; const aviso = e.mordidas === 1; if (!aviso) e.tempo -= MORDIDA; e.invul = 2.3; e.dor = .45; b.morde = .3; avisa(e, 'mordida', { x: b.x, y: b.y - b.alt * .6, aviso }); empurra(e, 300);   // a primeira é de graça: ensina que mordida tira tempo
}
/** A mordida abre espaço em volta: ninguém fica preso levando uma atrás da outra. */
function empurra(e, f) { for (const b of e.bugs) { const y = b.voa ? b.y + 34 : b.y; if (Math.abs(b.x) < 112 && Math.abs(y) < 60) { b.emp = (b.x < 0 ? -1 : 1) * f * (1.25 - Math.abs(b.x) / 160); b.tonto = 1.15; if (b.voa) { b.vx = (b.x < 0 ? -1 : 1) * 90; b.vy = -70; } } } }

// ---------------------------------------------------------------- tiros
const OMBRO = -31;
function bala(e, a, o = {}) { const w = ARMAS[o.arma || e.arma], v = w.vel; e.balas.push({ id: ++e.id, arma: o.arma || e.arma, x: (o.x ?? 0) + Math.cos(a) * (o.x === undefined ? 27 : 8), y: (o.y ?? OMBRO) + Math.sin(a) * (o.x === undefined ? 27 : 8), vx: Math.cos(a) * v, vy: Math.sin(a) * v, a, dano: w.dano * (1 + nivel(e, 'damage') * .5) * (o.f ?? 1), fura: nivel(e, 'pierce') * 2, quica: nivel(e, 'bounce'), foi: 0, ja: null, aux: !!o.aux }); }
function atira(e) {
  const n = 1 + nivel(e, 'multi'), w = e.arma, abre = w === 'bazuca' ? .16 : w === 'modem' ? .24 : .085; e.tiros++;
  for (let i = 0; i < n; i++) bala(e, e.ang + (i - (n - 1) / 2) * abre);
  if (e.p.m_fork && e.tiros % 5 === 0) for (const k of [-.5, -.3, .3, .5]) bala(e, e.ang + k);
  if (e.p.m_rocket && e.tiros % 10 === 0) bala(e, e.ang, { arma: 'bazuca', f: .9 });
  avisa(e, 'tiro', { arma: w, a: e.ang });
}
function perto(e, x, y, raio, fora) { let m = null, d = raio; for (const b of e.bugs) { if (b.vida <= 0 || (b.idade < VIDRO && b.porta >= 0) || (fora && fora.has(b.id))) continue; const k = Math.hypot(b.x - x, (b.voa ? b.y : b.y - b.alt / 2) - y); if (k < d) { d = k; m = b; } } return m; }
/** Ping na bazuca: a explosão pula para o zumbi mais perto que ficou de fora dela. */
function pula(e, x, y, raio, dano, vezes) { const foi = new Set(); for (let i = 1; i <= vezes; i++) { let m = null, d = 150; for (const b of e.bugs) { if (b.vida <= 0 || foi.has(b.id) || (b.idade < VIDRO && b.porta >= 0)) continue; const k = Math.hypot(b.x - x, (b.voa ? b.y : b.y - b.alt / 2) - y); if (k > raio && k < d) { d = k; m = b; } } if (!m) return; foi.add(m.id); x = m.x; y = m.voa ? m.y : m.y - m.alt / 2; bomba(e, x, y, raio * .8, dano * .7, .13 * i); } }
function bomba(e, x, y, raio, dano, espera = 0, tam = 'm') { if (e.bombas.length < 160) e.bombas.push({ x, y, raio, dano, espera, tam }); }
function acerta(b, x, y, r) { const y1 = b.voa ? b.y + b.alt / 2 : b.y, y0 = y1 - b.alt; return x > b.x - b.hw - r && x < b.x + b.hw + r && y > y0 - r && y < y1 + r; }
function fere(e, b, dano, como, vx, vy) {
  if (b.vida <= 0) return; b.vida -= dano; b.dor = .09;
  if (b.vida > 0) { avisa(e, 'feriu', { x: b.x, y: b.y - b.alt * .55, tipo: b.tipo }); return; }
  e.mortos++; e.golpe = e.jogado < e.golpeAte ? e.golpe + 1 : 1; e.golpeAte = e.jogado + .35; if (e.golpe > e.maiorGolpe) e.maiorGolpe = e.golpe;
  avisa(e, 'morreu', { b, como, vx, vy, n: e.mortos, golpe: e.golpe });
  if (b.tipo === 'dourado') { e.extra++; avisa(e, 'ouro', { x: b.x, y: b.y - 16 }); }
  const d = nivel(e, 'blast'); if (d && (como !== 'estouro' || e.r() < .28 + d * .16)) bomba(e, b.x, b.y - b.alt * .5, 19 + d * 7, .55 + d * .45, .06 + e.r() * .05, 'p');
}
function balasAndam(e, dt) {
  for (const t of e.balas) {
    const passo = Math.hypot(t.vx, t.vy) * dt, n = Math.max(1, Math.ceil(passo / 9));
    for (let i = 0; i < n && !t.fim; i++) {
      t.x += t.vx * dt / n; t.y += t.vy * dt / n; t.foi += passo / n;
      if (t.arma === 'modem') {   // a onda cresce, atravessa todo mundo e empurra
        const h = 9 + t.foi * .17 * (1 + nivel(e, 'pierce') * .18), cx = Math.cos(t.a), cy = Math.sin(t.a); if (t.foi > 330) { t.fim = true; break; }
        const parede = Math.abs(t.x) > LADO - 6 && t.x * t.vx > 0; if (t.quica > 0 && (parede || (t.y < -330 && t.vy < 0))) { t.quica--; if (parede) t.vx *= -1; else t.vy *= -1; t.a = Math.atan2(t.vy, t.vx); t.ja = null; t.foi = Math.min(t.foi, 140); }   // Ping no modem: a onda bate na parede e volta
        for (const b of e.bugs) { if (b.vida <= 0 || (b.idade < VIDRO && b.porta >= 0) || t.ja?.has(b.id)) continue; const dx = b.x - t.x, dy = (b.voa ? b.y : b.y - b.alt / 2) - t.y, ao = dx * cx + dy * cy, lado = Math.abs(dy * cx - dx * cy); if (Math.abs(ao) < 9 + b.hw * .6 && lado < h + b.alt * .3) { (t.ja ||= new Set()).add(b.id); b.emp += Math.sign(t.vx) * 70 * Math.abs(cx); b.tonto = Math.max(b.tonto, .22); fere(e, b, t.dano * (1 + nivel(e, 'pierce') * .2) * Math.max(.45, 1 - t.foi / 520), 'onda', t.vx * .5, t.vy * .3 - 60); } }
        continue;
      }
      for (const b of e.bugs) {
        if (b.vida <= 0 || (b.idade < VIDRO && b.porta >= 0) || t.ja?.has(b.id) || !acerta(b, t.x, t.y, 4)) continue;
        if (t.arma === 'bazuca') { const r = ARMAS.bazuca.raio * (1 + nivel(e, 'pierce') * .16); bomba(e, t.x, t.y, r, t.dano, 0, 'g'); if (t.quica) pula(e, t.x, t.y, r, t.dano, t.quica); t.fim = true; break; }
        (t.ja ||= new Set()).add(b.id); avisa(e, 'bateu', { x: t.x, y: t.y, a: t.a }); fere(e, b, t.dano, 'tiro', t.vx, t.vy);
        if (t.fura > 0) { t.fura--; continue; }
        const q = t.quica > 0 && perto(e, t.x, t.y, 96, t.ja); if (q) { t.quica--; const a = Math.atan2((q.voa ? q.y : q.y - q.alt / 2) - t.y, q.x - t.x), v = Math.hypot(t.vx, t.vy); t.vx = Math.cos(a) * v; t.vy = Math.sin(a) * v; t.a = a; t.dano *= .7; } else t.fim = true;
        break;
      }
      if (Math.abs(t.x) > FIM_X || t.y > 14 || t.y < -430) t.fim = true;
    }
  }
  if (e.balas.some(t => t.fim)) e.balas = e.balas.filter(t => !t.fim);
}
function bombasEstouram(e, dt) {
  if (!e.bombas.length) return; const agora = []; e.bombas = e.bombas.filter(b => (b.espera -= dt) > 0 || (agora.push(b), false));
  for (const o of agora) { avisa(e, 'estouro', o); for (const b of e.bugs) { if (b.vida <= 0 || (b.idade < VIDRO && b.porta >= 0)) continue; const bx = lim(o.x, b.x - b.hw, b.x + b.hw), y1 = b.voa ? b.y + b.alt / 2 : b.y, by = lim(o.y, y1 - b.alt, y1), d = Math.hypot(bx - o.x, by - o.y); if (d < o.raio) { const a = Math.atan2(b.y - b.alt / 2 - o.y, b.x - o.x); fere(e, b, o.dano * (1 - d / o.raio * .35), 'estouro', Math.cos(a) * 190, Math.sin(a) * 150 - 130); } } }
}
function ajuda(e, dt) {
  while (e.ajudantes.length < nivel(e, 'intern')) e.ajudantes.push({ espera: .4, x: 0, y: -74, a: 0 });
  e.ajudantes.forEach((d, i) => { const l = i ? 1 : -1, t = e.jogado; d.x += (l * 30 + Math.sin(t * 1.7 + i * 2) * 6 - d.x) * Math.min(1, dt * 6); d.y += (-72 + Math.sin(t * 2.3 + i) * 4 - d.y) * Math.min(1, dt * 6); d.espera -= dt; if (d.espera <= 0) { const b = perto(e, d.x, d.y, 210); if (b) { d.espera = .3 * .8 ** nivel(e, 'rate'); d.a = Math.atan2((b.voa ? b.y : b.y - b.alt / 2) - d.y, b.x - d.x); bala(e, d.a, { arma: 'pistola', x: d.x, y: d.y, f: .8, aux: true }); avisa(e, 'ajuda', { x: d.x, y: d.y, a: d.a }); } } });
}

// ---------------------------------------------------------------- cartas
function pode(e, k) { const c = CARTAS[k]; if (c.arma) return !e.armas.includes(k); if (c.junta) return !e.p[k] && c.junta.every(n => nivel(e, n) || e.arma === n); return nivel(e, k) < c.max && (k !== 'overtime' || e.tempo < SEGUNDOS - 6); }
/** Como no jogo: dois poderes e uma arma. Quando dá combinação, ela toma o lugar da arma e vem dourada. */
function daCartas(e) {
  const poderes = Object.keys(CARTAS).filter(k => CARTAS[k].max && pode(e, k)), sai = [];
  while (sai.length < 2 && poderes.length) { let soma = 0; for (const k of poderes) soma += CARTAS[k].peso; let v = e.r() * soma, i = 0; while (i < poderes.length - 1 && (v -= CARTAS[poderes[i]].peso) > 0) i++; sai.push(poderes.splice(i, 1)[0]); }
  const juntas = ['m_fork', 'm_rocket'].filter(k => pode(e, k)), armas = ['compilador', 'bazuca', 'modem'].filter(k => pode(e, k)); let t;
  if (juntas.length) t = juntas[Math.floor(e.r() * juntas.length)];
  else if (armas.length && (e.cartas % 3 === 0 || e.arma === 'pistola')) t = armas[Math.floor(e.r() * armas.length)];
  else if (poderes.length) t = poderes[Math.floor(e.r() * poderes.length)];
  if (t) sai.push(t); return sai;
}
function escolhe(e, i) {
  const k = e.mesa?.[i]; if (!k) return null; e.mesa = null; e.cartas++;
  if (CARTAS[k].arma) { e.arma = k; e.armas.push(k); e.espera = .15; } else e.p[k] = nivel(e, k) + 1;
  if (k === 'overtime') e.tempo = Math.min(SEGUNDOS, e.tempo + 5); if (k === 'shield') e.escudo = 1;
  e.invul = Math.max(e.invul, .8); avisa(e, 'carta', { c: k }); return k;
}
/** Quanto falta para a próxima carta, de 0 a 1. */
function progresso(e) { const n = e.cartas - (e.extras || 0), a = n ? PRECO[n - 1] ?? 9e9 : 0, b = PRECO[n] ?? 9e9, z = PRAZO[n], y = e.desde || 0; return lim(Math.max((e.mortos - a) / (b - a), z ? (e.jogado - y) / Math.max(1, z - y) : 0), 0, 1); }
const merece = (e, n) => e.mortos >= (PRECO[n] ?? 9e9) || e.jogado >= (PRAZO[n] ?? 9e9);

// ---------------------------------------------------------------- um instante da partida
function passo(e, dt, mira) {
  if (e.fim || e.mesa) return;
  if (e.lento > 0) { e.lento -= dt; dt *= .3; }
  e.tempo -= dt; e.jogado += dt; if (e.invul > 0) e.invul -= dt; if (e.dor > 0) e.dor -= dt; if (e.p.shield && e.escudo < 1) e.escudo += dt / 9;
  if (mira) { e.mira.x = mira.x; e.mira.y = mira.y; e.mira.atira = mira.atira; }
  // mais um zero no código
  if (e.etapa < ETAPAS.length - 1 && (e.tempo <= ETAPAS[e.etapa].ate || (e.etapa === 0 && e.saiu >= 5 && !e.bugs.length))) { e.etapa++; e.saiu = 0; e.conta = 1; e.lento = 1; avisa(e, 'zero', { n: ETAPAS[e.etapa].zumbis, etapa: e.etapa }); }
  solta(e, dt);
  // o estudante: vira, mira e atira
  const dx = e.mira.x, dy = e.mira.y - OMBRO; if (Math.abs(dx) > 3) e.lado = dx < 0 ? -1 : 1;
  if (Math.hypot(dx, dy) > 12) { const sobe = lim(Math.atan2(-dy, Math.abs(dx)), -.42, Math.PI / 2); e.ang = Math.atan2(-Math.sin(sobe), Math.cos(sobe) * e.lado); }
  e.espera -= dt; if (e.mira.atira && e.espera <= 0) { atira(e); e.espera = Math.max(0, e.espera + ARMAS[e.arma].cada * .78 ** nivel(e, 'rate')); if (e.espera <= 0) e.espera = .01; }
  ajuda(e, dt); balasAndam(e, dt); bombasEstouram(e, dt);
  for (const b of e.bugs) if (b.vida > 0) anda(e, b, dt);
  if (e.bugs.some(b => b.vida <= 0 || b.foi)) e.bugs = e.bugs.filter(b => b.vida > 0 && !b.foi);
  if (e.tempo <= 0) { e.tempo = 0; e.fim = true; avisa(e, 'fim', {}); return; }
  // carta: a cada tantos bugs, e uma de presente por ladrão dourado
  const pagas = e.cartas - (e.extras || 0);
  if (e.tempo > 1.2 && e.lento <= 0 && (e.extra > 0 || merece(e, pagas))) { const m = daCartas(e); if (m.length) { if (!merece(e, pagas)) { e.extra--; e.extras = (e.extras || 0) + 1; e.deOuro = true; } else { e.deOuro = false; e.desde = e.jogado; } e.mesa = m; avisa(e, 'mesa', { cartas: m, ouro: e.deOuro }); } }
}

// ---------------------------------------------------------------- jogador de mentira: para os testes e para a tela de abertura
/** nivel 0 = começou hoje, 1 = joga às vezes, 2 = joga bem. */
function robo(e, n = 1, d = {}) {
  d.espera = (d.espera ?? 0) - 1 / 60; d.r ||= sorte((e.semente ^ 0x5bd1e995) >>> 0);
  if (d.espera <= 0) {
    d.espera = [.55, .3, .14][n] * (.7 + d.r() * .6); const erra = [20, 10, 4][n]; let m = null, v = -1;
    if (n === 0) { const l = e.bugs.filter(b => b.idade > .3); m = l[Math.floor(d.r() * l.length)]; if (d.r() < .45) m = perto(e, 0, OMBRO, 400) || m; }
    else for (const b of e.bugs) { if (b.idade < .3) continue; const by = b.voa ? b.y : b.y - b.alt / 2, a = Math.atan2(by - OMBRO, b.x), dist = Math.hypot(b.x, by - OMBRO); let s = 0; if (n === 2 || d.r() < .4) for (const o of e.bugs) { const oy = o.voa ? o.y : o.y - o.alt / 2, k = Math.abs(Math.atan2(oy - OMBRO, o.x) - a); if (k < .09) s += 1; } s += dist < 80 ? 14 : dist < 130 ? 5 : 0; if (b.tipo === 'dourado') s += 9; if (s > v) { v = s; m = b; } }
    if (m) d.m = { x: m.x + (d.r() - .5) * 2 * erra + m.lado * m.vel * .1, y: (m.voa ? m.y : m.y - m.alt / 2) + (d.r() - .5) * 2 * erra };
  }
  const q = d.m || { x: 40, y: -120 }; d.x = (d.x ?? q.x) + (q.x - (d.x ?? q.x)) * [.12, .2, .45][n]; d.y = (d.y ?? q.y) + (q.y - (d.y ?? q.y)) * [.12, .2, .45][n];
  return { x: d.x, y: d.y, atira: n > 0 || (e.jogado % 3.1) > .25 };
}

return { AND, BICHOS, ETAPAS, PORTAS, ARMAS, CARTAS, sorte, nova, daCartas, escolhe, progresso, passo, robo, LADO, FIM_X, SAIDA, SEGUNDOS, MORDIDA };
})();
M.som = (() => {
/* Os sons do desafio. Os efeitos são as mesmas receitas do jogo, feitas na hora pelo navegador; música, falas e alguns tiros são gravações. */

const TAXA = 22050, V2 = Math.PI * 2;
/** Uma nota que escorrega, com chiado misturado. redondo = grave, para o peso do golpe. */
const nota = (de, ate, seg, vol, chiado = 0, redondo = false) => { const o = new Float32Array(Math.floor(TAXA * seg)); let f = 0; for (let i = 0; i < o.length; i++) { const t = i / o.length; f += (de + (ate - de) * t) / TAXA; const w = redondo ? Math.sin(f * V2) : f % 1 < .5 ? 1 : -1; o[i] = (w + (Math.random() * 2 - 1 - w) * chiado) * vol * (1 - t) ** 1.5; } return o; };
/** Gosma: chiado que vai ficando abafado. */
const gosma = (seg, vol) => { const o = new Float32Array(Math.floor(TAXA * seg)); let b = 0; for (let i = 0; i < o.length; i++) { const t = i / o.length; b += (Math.random() * 2 - 1 - b) * (1 - Math.exp(-V2 * (1800 - 1500 * t) / TAXA)); o[i] = b * 2.2 * vol * (1 - t) ** 1.3; } return o; };
const depois = (seg, s) => { const n = Math.floor(TAXA * seg), o = new Float32Array(n + s.length); o.set(s, n); return o; };

const RECEITAS = {
  bateu: () => [nota(520, 240, .03, .16, .6), nota(150, 60, .07, .3, 0, true)],
  caiu: () => [gosma(.13, .5), nota(150, 45, .12, .45, 0, true)],
  caiuFeio: () => [gosma(.24, .6), nota(110, 35, .24, .6, 0, true), nota(300, 60, .12, .2, .7)],
  commit: () => [nota(880, 1320, .08, .17)],
  modem: () => [nota(1180, 1180, .05, .12, .15), depois(.05, nota(2100, 1500, .09, .12, .6)), nota(150, 70, .1, .3, 0, true)],
  drone: () => [nota(500, 900, .08, .1)],
  dor: () => [nota(200, 50, .35, .4, .4), nota(100, 35, .25, .5, 0, true)],
  escudo: () => [nota(1150, 900, .05, .14, .15), nota(2300, 1800, .03, .08), depois(.06, nota(1500, 700, .16, .16, .2))],
  mesa: () => [gosma(.07, .4), depois(.07, gosma(.07, .4)), depois(.14, gosma(.08, .45)), nota(300, 900, .3, .09, .2)],
  escolhe: () => [nota(620, 560, .04, .22, .3), nota(150, 90, .08, .35, 0, true)],
  ouro: () => [nota(1500, 700, .16, .16, .2), nota(2600, 1900, .1, .1, .1), nota(120, 60, .14, .45, 0, true), depois(.1, nota(660, 1500, .3, .25))],
  chiado: () => [nota(1000, 1000, .3, .11, 1), nota(120, 120, .3, .05, .1)],
  tranco: () => [nota(90, 28, .34, .8, 0, true), gosma(.26, .6)],
  tique: () => [nota(1180, 1180, .06, .18)],
  coracao: () => [nota(74, 44, .13, .6, 0, true), depois(.2, nota(62, 40, .12, .42, 0, true))],
  carimbo: () => [nota(420, 90, .2, .35, .85), nota(120, 38, .2, .7, 0, true)],
  sinal: () => { const o = []; for (let i = 0; i < 9; i++) o.push(depois(i * .085, nota(i % 2 ? 1320 : 1250, i % 2 ? 1310 : 1240, .1, .2, .08))); return o; },
  passou: () => [523, 659, 784].map((f, i) => depois(i * .08, nota(f, f, .09, .2))).concat(depois(.24, nota(1046, 1060, .26, .22))),
  tchau: () => [nota(500, 160, .5, .3)],
};
const FAIXA = { tiro: 4, corpo: 6, moeda: 3, resto: 6 }, DE = { pistola: 'tiro', compilador: 'tiro', bazuca: 'tiro', modem: 'tiro', drone: 'tiro', bateu: 'corpo', caiu: 'corpo', caiuFeio: 'corpo', estouro: 'corpo', estourao: 'corpo', commit: 'moeda' };
const VAO = { bateu: 40, caiu: 34, commit: 45, estouro: 55, estourao: 120, caiuFeio: 90, chiado: 260, drone: 70, mastiga: 400, tranco: 90 };   // espera mínima do mesmo som, em ms
const GRAVADOS = ['pistola', 'compilador', 'bazuca', 'estouro', 'estourao', 'mastiga', 'tecla', 'nivel', 'carta'];

const S = { ctx: null, calmo: null, sai: null, fora: null, mus: null, fx: null, on: true, buf: {}, ult: {}, faixa: {}, voz: null, musica: null, tom: 1 };
/** No site, os sons curtos vêm num arquivo só, em paralelo. Se ele ainda está a caminho, espera um pouco antes de pedir cada som separado. */
const chegou = () => { const s = window.SONS ? null : document.querySelector('#sons'); return s && new Promise(ok => { s.addEventListener('load', ok); s.addEventListener('error', ok); setTimeout(ok, 8000); }); };
const pega = async n => { if (S.buf[n]) return S.buf[n]; if (n !== 'musica') await chegou(); const d = window.SONS?.[n] ? Uint8Array.from(atob(window.SONS[n]), c => c.charCodeAt(0)).buffer : await (await fetch(`som/${n}.mp3`)).arrayBuffer(); return S.buf[n] = await S.ctx.decodeAudioData(d); };

/** As receitas são feitas antes do primeiro toque, uma de cada vez, para o "Jogar" responder na hora. */
const FEITAS = {}, faz = n => FEITAS[n] ||= (c => { const o = new Float32Array(Math.max(...c.map(x => x.length))); for (const x of c) for (let i = 0; i < x.length; i++) o[i] += x[i]; return o; })(RECEITAS[n]());
const adianta = () => { const l = Object.keys(RECEITAS), uma = () => { if (l.length) { faz(l.shift()); setTimeout(uma, 40); } }; uma(); };
/** Alguns celulares guardam meio segundo de som antes de tocar. Neles, os tiros ganham uma saída sem espera, que às vezes falha por 3 milésimos. A música e as falas ficam na saída comum, que atrasa mas nunca falha. */
function contextos() { const C = window.AudioContext || window.webkitAudioContext; if (!C) return []; const c = new C(); if (c.baseLatency > .05) try { return [new C({ latencyHint: 0 }), c]; } catch { /* fica com uma saída só */ } return [c, c]; }
const todas = f => { for (const c of new Set([S.ctx, S.calmo])) f(c); };
/** O que passa do limite dobra em vez de quebrar: dez explosões juntas não estalam mais no alto-falante. */
function dobra(ctx) { const e = ctx.createGain(), s = ctx.createWaveShaper(), n = 1025, k = new Float32Array(n), a = .7, z = .28; for (let i = 0; i < n; i++) { const x = (i / (n - 1) * 2 - 1) * 2, m = Math.abs(x); k[i] = m < a ? x : Math.sign(x) * (a + z * (1 - Math.exp(-(m - a) / z))); } e.gain.value = .5; s.curve = k; e.connect(s); s.connect(ctx.destination); return e; }

/** Só dá para ligar o som dentro de um toque da pessoa. */
function liga() {
  if (S.ctx) { if (S.on) todas(c => c.resume?.()); return; }
  [S.ctx, S.calmo] = contextos(); if (!S.ctx) return;
  const porta = c => { const teto = c.createDynamicsCompressor(), g = c.createGain(); teto.threshold.value = -10; teto.ratio.value = 12; teto.attack.value = .002; teto.release.value = .12; teto.connect(dobra(c)); g.gain.value = S.on ? .9 : 0; g.connect(teto); return g; };
  S.sai = porta(S.ctx); S.fora = S.calmo === S.ctx ? S.sai : porta(S.calmo); S.fx = S.ctx.createGain(); S.fx.connect(S.sai); S.mus = S.calmo.createGain(); S.mus.gain.value = .34; S.mus.connect(S.fora);
  for (const n in RECEITAS) { const o = faz(n), b = S.ctx.createBuffer(1, o.length, TAXA); b.getChannelData(0).set(o); S.buf[n] = b; }
  GRAVADOS.forEach(n => pega(n).catch(() => {}));
}
const prepara = nomes => { if (S.ctx) nomes.forEach(n => pega(n).catch(() => {})); };
function volume(on) { S.on = on; if (!S.ctx) return; for (const [g, c] of [[S.sai, S.ctx], [S.fora, S.calmo]]) g.gain.setTargetAtTime(on ? .9 : 0, c.currentTime, .02); if (on) todas(c => c.resume?.()); }
const dorme = sim => { if (S.ctx) todas(c => (sim ? c.suspend?.() : c.resume?.())); };

function toca(n, vol = 1, tom = 0) {
  if (!S.ctx || !S.on || S.ctx.state !== 'running') return; const b = S.buf[n]; if (!b) return;
  const t = performance.now(); if (t - (S.ult[n] || -999) < (VAO[n] || 12)) return; S.ult[n] = t;
  const f = DE[n] || 'resto', l = S.faixa[f] ||= []; if (l.length >= FAIXA[f]) { const v = l.shift(); try { v.stop(); } catch { /* já tinha acabado */ } }
  const s = S.ctx.createBufferSource(), g = S.ctx.createGain(); s.buffer = b; s.playbackRate.value = tom || .92 + Math.random() * .16; g.gain.value = vol; s.connect(g).connect(S.fx); s.onended = () => { const i = l.indexOf(s); if (i >= 0) l.splice(i, 1); g.disconnect(); }; l.push(s); s.start();
}
const leva = (no, c, vol, em, ritmo) => no.gain.setTargetAtTime(vol, c.currentTime + em, ritmo), solta = (no, c) => no.gain.cancelScheduledValues(c.currentTime);
/** Uma fala por vez. A música e os tiros abaixam para ela aparecer. Devolve quantos segundos ela tem. */
function fala(n, vol = 1.5) {
  if (!S.ctx || !S.on || !S.buf[n]) return 0; if (S.voz) { try { S.voz.stop(); } catch { /* já tinha acabado */ } }
  const c = S.calmo, s = c.createBufferSource(), g = c.createGain(), d = S.buf[n].duration; s.buffer = S.buf[n]; g.gain.value = vol; s.connect(g).connect(S.fora); s.start(); S.voz = s;
  solta(S.fx, S.ctx); leva(S.fx, S.ctx, .38, 0, .04); leva(S.fx, S.ctx, 1, d + (c === S.ctx ? 0 : .35), .2); solta(S.mus, c); leva(S.mus, c, .16, 0, .05); leva(S.mus, c, .34, d, .3);
  s.onended = () => { if (S.voz === s) S.voz = null; }; return d;
}
const falando = () => !!S.voz;
/** Corta a fala no meio e devolve o volume dos outros sons. */
function cala() { if (!S.voz) return; const v = S.voz; S.voz = null; try { v.stop(); } catch { /* já tinha acabado */ } solta(S.fx, S.ctx); leva(S.fx, S.ctx, 1, 0, .05); solta(S.mus, S.calmo); leva(S.mus, S.calmo, .34, 0, .05); }
async function musica(toca_ = true) {
  if (!S.ctx) return; if (!toca_) { S.quer = false; const m = S.musica; S.musica = null; if (m) { m.g.gain.setTargetAtTime(0, S.calmo.currentTime, .25); setTimeout(() => { try { m.s.stop(); } catch { /* já parou */ } }, 1200); } return; }
  S.quer = true; if (S.musica) return ritmo(1); let b; try { b = await pega('musica'); } catch { return; } if (!S.quer || S.musica) return;
  const s = S.calmo.createBufferSource(), g = S.calmo.createGain(); s.buffer = b; s.loop = true; s.playbackRate.value = S.tom; s.connect(g).connect(S.mus); s.start(); S.musica = { s, g };
}
/** A música corre mais conforme a horda cresce. */
function ritmo(k) { S.tom = k; if (S.musica) S.musica.s.playbackRate.setTargetAtTime(k, S.calmo.currentTime, .4); }

return { adianta, liga, prepara, volume, dorme, toca, fala, falando, cala, musica, ritmo };
})();
M.quadro = (() => {
/* O quadro do jogo, pintado ponto a ponto na memória e entregue pronto para a tela.
   Pedir centenas de figuras por quadro ao navegador custava 10 ms num celular simples (Galaxy M30). Pintando aqui, sobra tempo.
   Cada ponto é um número inteiro com as quatro partes da cor. Ponto vazio vale zero. */

let D = new Int32Array(1), W = 1, H = 1, ox = 0, oy = 0, x0 = 0, y0 = 0, x1 = 1, y1 = 1, foto = null, saida = null;   // folha, tremida e janela de corte
const CHEIO = -0x1000000;   // a partir daqui, e abaixo de zero, o ponto é opaco

/** Mistura o ponto s sobre o ponto d. a vai de 0 a 256. */
const mistura = (d, s, a) => { const rb = d & 0xff00ff, g = d & 0xff00; return CHEIO | (rb + (Math.imul((s & 0xff00ff) - rb, a) >> 8)) & 0xff00ff | (g + (Math.imul((s & 0xff00) - g, a) >> 8)) & 0xff00; };
const CORES = new Map();
/** '#rrggbb' ou 'rgba(r,g,b,a)' vira { p: ponto, a: 0 a 256 }. */
function cor(t) { let c = CORES.get(t); if (c) return c; const n = t[0] === '#' ? [1, 3, 5].map(i => parseInt(t.slice(i, i + 2), 16)) : t.match(/[\d.]+/g).map(Number); c = { p: CHEIO | n[2] << 16 | n[1] << 8 | n[0], a: Math.round((n[3] ?? 1) * 256) }; CORES.set(t, c); return c; }

// ================================================================ figuras
/** Uma folha de quadros de w por h. As faixas dizem, linha por linha, onde o desenho começa e acaba; são medidas na primeira vez que o quadro aparece. */
const nova = (d, L, w, h) => { let solida = true; for (let i = 0; i < d.length; i++) { const a = d[i] >>> 24; if (a < 8) d[i] = 0; else if (a > 247) d[i] |= CHEIO; else solida = false; } return { d, L, w, h, n: Math.max(1, Math.round(L / w)), faixas: [], solida }; };   // navegadores com proteção mexem de leve no que se lê da tela
function figura(img, w = img.width, h = img.height) { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); return nova(new Int32Array(x.getImageData(0, 0, c.width, c.height).data.buffer), c.width, w, h); }
function faixa(f, i, j) {
  const k = j * f.n + i; if (f.faixas[k]) return f.faixas[k]; const { d, L, w, h } = f, r = new Int16Array(h * 2 + 2); let a = h, b = 0;
  for (let v = 0; v < h; v++) { const p = (j * h + v) * L + i * w; let e = 0, g = w; while (e < w && !d[p + e]) e++; if (e === w) continue; while (!d[p + g - 1]) g--; r[v * 2] = e; r[v * 2 + 1] = g; if (v < a) a = v; b = v + 1; }
  r[h * 2] = a; r[h * 2 + 1] = b; return f.faixas[k] = r;
}
/** A mesma folha multiplicada por uma cor: o branco vira a cor, as sombras continuam sombras. */
function tinge(f, t) { const c = cor(t).p, m = i => (c >> i & 255) / 255, [r, g, b] = [m(0), m(8), m(16)]; return { ...f, d: f.d.map(p => p && (p & CHEIO | Math.round((p >> 16 & 255) * b) << 16 | Math.round((p >> 8 & 255) * g) << 8 | Math.round((p & 255) * r))) }; }

// ================================================================ a folha
function folha(c) { W = c.width; H = c.height; foto = new ImageData(W, H); D = new Int32Array(foto.data.buffer); saida = c.getContext('2d', { alpha: false }); comeca(0, 0); }
function comeca(x, y) { ox = x; oy = y; janela(); }
/** Só pinta dentro deste retângulo. Sem nada, a folha toda. */
function janela(x = -ox, y = -oy, w = W, h = H) { x0 = Math.max(0, x + ox); y0 = Math.max(0, y + oy); x1 = Math.min(W, x + ox + w); y1 = Math.min(H, y + oy + h); }
const mostra = () => saida.putImageData(foto, 0, 0);

/** O fundo pronto, com uma sobra m em volta para a tremida. */
function fundo(p, L, m) { const a = Math.max(-m, Math.min(m, ox)), b = Math.max(-m, Math.min(m, oy)); for (let y = 0; y < H; y++) { const o = (y + m - b) * L + m - a; D.set(p.subarray(o, o + W), y * W); } }
/** Uma figura grande e quase toda cheia: as linhas sem buraco vão de uma vez só. */
function parede(f, x, y) {
  const B = D, r = faixa(f, 0, 0), { d, w, h } = f; x += ox; y += oy; f.inteira ||= Array.from({ length: h }, (_, v) => { for (let u = r[v * 2]; u < r[v * 2 + 1]; u++) if (!d[v * w + u]) return false; return true; });
  for (let v = Math.max(r[h * 2], y0 - y), fim = Math.min(r[h * 2 + 1], y1 - y); v < fim; v++) { const a = Math.max(r[v * 2], x0 - x), b = Math.min(r[v * 2 + 1], x1 - x), s = v * w, o = (y + v) * W + x; if (a >= b) continue; if (f.inteira[v]) B.set(d.subarray(s + a, s + b), o + a); else for (let u = a; u < b; u++) { const p = d[s + u]; if (p !== 0) B[o + u] = p; } }
}
function ret(x, y, w, h, t, forca = 1) {
  const B = D, c = cor(t), p = c.p, a = Math.round(c.a * forca), e = Math.max(x + ox, x0), g = Math.min(x + ox + w, x1); if (e >= g || a <= 0) return;
  for (let v = Math.max(y + oy, y0), fim = Math.min(y + oy + h, y1); v < fim; v++) { const o = v * W; if (a < 256) for (let u = e; u < g; u++) B[o + u] = mistura(B[o + u], p, a); else if (g - e > 24) B.fill(p, o + e, o + g); else for (let u = e; u < g; u++) B[o + u] = p; }
}
/** Cola o quadro (i, j) da folha com o canto em (x, y). vira: espelhado. tinta: tudo numa cor só. forca: quanto aparece, de 0 a 1. */
function cola(f, i, j, x, y, vira = false, tinta = 0, forca = 1) {
  const B = D, r = faixa(f, i, j), { d, L, w, h } = f, F = Math.round(forca * 256), simples = tinta === 0 && F > 255 && f.solida; x += ox; y += oy; if (x >= x1 || x + w <= x0) return;
  const fim = Math.min(r[h * 2 + 1], y1 - y), e = vira ? x + w - x1 : x0 - x, g = vira ? x + w - x0 : x1 - x;
  for (let v = Math.max(r[h * 2], y0 - y); v < fim; v++) {
    const a = Math.max(r[v * 2], e), b = Math.min(r[v * 2 + 1], g), s = (j * h + v) * L + i * w, o = (y + v) * W + x;
    if (!simples) { for (let u = a, q = vira ? o + w - 1 - a : o + a; u < b; u++, q += vira ? -1 : 1) { const p = d[s + u]; if (p === 0) continue; const A = p >>> 24, k = (A + (A >> 7)) * F >> 8; B[q] = k > 255 ? tinta || p : mistura(B[q], tinta || p, k); } }
    else if (vira) { const q = o + w - 1; for (let u = a; u < b; u++) { const p = d[s + u]; if (p !== 0) B[q - u] = p; } }
    else for (let u = a; u < b; u++) { const p = d[s + u]; if (p !== 0) B[o + u] = p; }
  }
}
/** O quadro (i, j) em outro tamanho, sem borrar. */
function estica(f, i, j, x, y, w2, h2, vira = false, tinta = 0) {
  const B = D, { d, L, w, h } = f; x += ox; y += oy;
  for (let v = Math.max(0, y0 - y); v < Math.min(h2, y1 - y); v++) { const s = (j * h + Math.floor((v + .5) * h / h2)) * L + i * w; for (let u = Math.max(0, x0 - x); u < Math.min(w2, x1 - x); u++) { const p = d[s + Math.floor(((vira ? w2 - 1 - u : u) + .5) * w / w2)]; if (p !== 0) B[(y + v) * W + x + u] = tinta || p; } }
}
/** Um projétil virado para onde voa, com o meio em (x, y). */
function gira(f, x, y, ang) {
  const B = D, c = Math.cos(ang), s = Math.sin(ang), { d, w, h } = f, r = Math.ceil(Math.hypot(w, h) / 2) + 1, a = w >> 1, b = h >> 1; x += ox; y += oy;
  for (let j = Math.max(-r, y0 - y); j < Math.min(r, y1 - y); j++) for (let i = Math.max(-r, x0 - x); i < Math.min(r, x1 - x); i++) { const u = Math.floor((i + .5) * c + (j + .5) * s + a), v = Math.floor((j + .5) * c - (i + .5) * s + b); if (u < 0 || v < 0 || u >= w || v >= h) continue; const p = d[v * w + u]; if (p !== 0) B[(y + j) * W + x + i] = p; }
}
/** Pinta para sempre numa figura cheia, só onde ela já tem alguma coisa. mancha: { p, a } misturada por cima do desenho antes de colar. */
function carimba(base, f, i, j, x, y, vira = false, mancha = null) {
  const { d, L, w, h } = f, B = base.d; for (let v = Math.max(0, -y); v < Math.min(h, base.h - y); v++) for (let u = 0; u < w; u++) { const X = x + (vira ? w - 1 - u : u), o = (y + v) * base.w + X, p = d[(j * h + v) * L + i * w + u]; if (!p || X < 0 || X >= base.w || !B[o]) continue; const q = mancha ? mistura(p, mancha.p, mancha.a) : p, A = p >>> 24; B[o] = A > 254 ? q : mistura(B[o], q, A); }
}
function carimbaRet(base, x, y, w, h, t, forca = 1) { const c = cor(t), a = Math.round(c.a * forca), B = base.d; for (let v = Math.max(0, y); v < Math.min(base.h, y + h); v++) for (let u = Math.max(0, x); u < Math.min(base.w, x + w); u++) { const o = v * base.w + u; if (B[o]) B[o] = mistura(B[o], c.p, a); } }
/** Junta camadas [figura, i, j, x, y, vira] numa figura nova de w por h, com um contorno de um ponto em volta. */
function contorna(camadas, w, h, t) {
  const m = new Int32Array(w * h), c = cor(t).p; for (const [f, i, j, x, y, vira] of camadas) { const { d, L } = f; for (let v = 0; v < f.h; v++) { const Y = y + v; if (Y < 0 || Y >= h) continue; const s = (j * f.h + v) * L + i * f.w; for (let u = 0; u < f.w; u++) { const p = d[s + u]; if (p) m[Y * w + x + (vira ? f.w - 1 - u : u)] = p; } } }
  const o = m.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = y * w + x; if (!m[k]) continue; for (let a = y ? y - 1 : 0; a <= y + 1 && a < h; a++) for (let b = x ? x - 1 : 0; b <= x + 1 && b < w; b++) if (!m[a * w + b]) o[a * w + b] = c; } return nova(o, w, w, h);
}
/** Mistura uma cor numa lista de pontos da folha (a borda vermelha do perigo). */
function pontos(l, t, forca) { const B = D, p = cor(t).p, a = Math.round(forca * 256); for (let i = 0; i < l.length; i++) B[l[i]] = mistura(B[l[i]], p, a); }

return { mistura, cor, nova, figura, tinge, folha, comeca, janela, mostra, fundo, parede, ret, cola, estica, gira, carimba, carimbaRet, contorna, pontos };
})();
M.pinta = (() => {
/* O desenho do desafio. Tudo em pixels da arte, numa tela pequena que depois é ampliada sem borrar.
   A regra (regra.js) só avisa o que aconteceu; aqui cada aviso vira gosma, estouro, tremida e som. */
const { MED } = M.medidas;
const { AND, LADO, PORTAS } = M.regra;
const { toca, fala, falando } = M.som;
const Q = M.quadro;

const V = { W: 270, H: 480, cx: 135, base: 456, alvo: { x: 250, y: 24 }, calma: false, leve: false };   // leve: o aparelho engasgou, então menos gosma e menos pedaços no ar
const T = {}, PE = { zumbi: 32, robo: 32, mini: 21, boca: 24, torre: 40, guarda: 36, dourado: 21 };
const COR = { zumbi: '#8cf03c', robo: '#a8dc5a', mini: '#ff7a66', boca: '#e8b04a', torre: '#6fd0a0', guarda: '#ff8a3a', dourado: '#ffd23f', drone: '#ffc53d', nulo: '#d3c6ff' };
const TINTA = '#07060f', CREME = '#fff3d6', OURO = '#ffd23f', RUBRO = '#ff3b2c', AGUA = '#3fe3cd';
const PX = 150, PY = 432;                                     // onde fica o pé da pessoa no desenho do prédio
const TELA = { x: -58, y: 44 - PY, w: 115, h: 49 };           // o vidro do monitor
const lim = (v, a, b) => (v < a ? a : v > b ? b : v), sorteia = (a, b) => a + Math.random() * (b - a), um = l => l[Math.floor(Math.random() * l.length)];
const cria = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingEnabled = false; return [c, x]; };
const LUZ = Q.cor(CREME).p, FRIO = { p: Q.cor('#0e0920').p, a: 128 };   // o clarão de quem levou um tiro, e a sombra de quem ficou no chão

// ================================================================ arte
const BICHOS_ = ['zumbi', 'robo', 'mini', 'boca', 'torre', 'guarda', 'dourado', 'drone', 'nulo'], ARMAS_ = ['pistola', 'compilador', 'bazuca', 'modem'];
const abre = n => new Promise((ok, ko) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().then(() => ok(i), () => ok(i)) : ok(i)); i.onerror = () => ko(new Error('arte ' + n)); i.src = window.ARTES?.[n] || `img/${n}.webp`; });

async function carrega() {
  const larga = { clarao: 56, foguete: 0, bala: 0, traco: 0, nuvens: 0, commit: 10, faisca: 20, estouro_m: 168, estouro_p: 112, estouro_mini: 48, gosma: 56, gosma_p: 40, estagiario: MED.estagiario.w }, I = {};
  await Promise.all([...BICHOS_.flatMap(n => [n, n + '_x']), 'predio', 'ceu', 'fundo', ...Object.keys(larga)].map(async n => { I[n] = await abre(n); }));
  for (const n of BICHOS_) { const m = MED[n], x = MED[n + '_x']; T[n] = { m, f: Q.figura(I[n], m.w, m.h), mx: x, x: Q.figura(I[n + '_x'], x.w, x.h) }; }
  for (const [n, w] of Object.entries(larga)) T[n] = Q.figura(I[n], w || I[n].width, n === 'clarao' ? 56 : I[n].height);
  for (const n of ['gosma', 'gosma_p']) { const f = T[n]; T[n] = {}; for (const c of new Set(Object.values(COR))) T[n][c] = Q.tinge(f, c); }
  T.predio = I.predio; T.ceu = I.ceu; T.fundo = I.fundo; const p = T.limpa = Q.figura(I.predio); T.casa = Q.nova(new Int32Array(p.w * p.h), p.w, p.w, p.h); T.escudo = Q.figura(bolha(33)); T.queimado = Q.figura(queimado(26)); limpaCasa();
  if (T.casa.d[300 * p.w + 150] >>> 24 !== 255) throw new Error('desenhos');   // há navegadores que não deixam a página ler os próprios desenhos
}
/** O corpo e os braços de quem joga. */
async function veste(quem) {
  T.quem ||= {}; if (!T.quem[quem]) { const [c, ...b] = await Promise.all([abre('corpo_' + quem), ...ARMAS_.map(a => abre(`braco_${quem}_${a}`))]); T.quem[quem] = { corpo: Q.figura(c, 96, 80), braco: b.map(i => Q.figura(i, 96, 80)), prontos: new Map() }; }
  T.eu = T.quem[quem]; T.nome = quem;
}
/** Os textos grandes ficam prontos antes da prova, para não engasgar na hora. */
function esquenta() { for (const n of [50, 500, 5000, 50000]) { letras('zumbis = ' + String(n).slice(0, -1), 30, CREME); letras(String(n), 30, OURO, ''); letras(String(n), 30, RUBRO, ''); } for (const g of [12, 25]) letras('x' + g); for (const g of [50, 100, 200]) letras('x' + g, 30, OURO); letras('0', 40, RUBRO); letras('−2 segundos', 30, RUBRO); letras('NHAC!'); letras('A próxima tira 2 s!', 20, OURO); letras('LADRÃO DE COMMIT!', 20, OURO); letras('CARTA GRÁTIS', 20, OURO); letras('Fugiu!'); }
function bolha(r) { const [c, x] = cria(r * 2 + 1, r * 2 + 1); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r - 1.1 && d <= r) { x.fillStyle = '#bff6ff'; x.fillRect(i + r, j + r, 1, 1); } else if (d <= r - 1 && d > r - 5 && (i + j) % 2 === 0) { x.fillStyle = 'rgba(63,227,205,.55)'; x.fillRect(i + r, j + r, 1, 1); } } return c; }
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function queimado(r) { const [c, x] = cria(r * 2, r * 2); x.fillStyle = 'rgba(9,6,20,.55)'; for (let j = 0; j < r * 2; j++) for (let i = 0; i < r * 2; i++) { const d = Math.hypot(i - r, j - r) / r; if (d < 1 && (1 - d) * 1.5 > B4[(j % 4) * 4 + i % 4] / 16) x.fillRect(i, j, 1, 1); } return c; }

/** Letras do jogo com corte seco e contorno, guardadas prontas. */
const LETRAS = new Map();
function letras(t, tam = 20, cor = CREME, borda = TINTA) {
  const k = t + '|' + tam + cor + borda; let c = LETRAS.get(k); if (c) return c; if (LETRAS.size > 260) LETRAS.clear();
  const f = `${tam}px "Jersey 10"`, e = tam >= 20 ? 2 : 1, [m, y] = cria(8, 8); y.font = f; const w = Math.ceil(y.measureText(t).width) + e * 2 + 2, h = Math.ceil(tam * 1.05) + e * 2; m.width = w; m.height = h; y.font = f; y.fillStyle = '#fff'; y.fillText(t, e, Math.round(tam * .85) + e);
  const a = y.getImageData(0, 0, w, h).data, d = new Int32Array(w * h), l = []; for (let i = 0; i < d.length; i++) if (a[i * 4 + 3] > 120) l.push(i);
  if (borda) { const b = Q.cor(borda).p; for (const i of l) { const u = i % w, v = (i - u) / w; for (let j = Math.max(0, v - e); j <= Math.min(h - 1, v + e); j++) d.fill(b, j * w + Math.max(0, u - e), j * w + Math.min(w, u + e + 1)); } }
  const p = Q.cor(cor).p; for (const i of l) d[i] = p; c = Q.nova(d, w, w, h); LETRAS.set(k, c); return c;
}

// ================================================================ tamanho e fundo
function ajeita(W, H, base) {
  V.W = W; V.H = H; V.cx = Math.floor(W / 2); V.base = base; const M = 8, [, x] = cria(W + M * 2, H + M * 2); x.translate(M, M); if (!T.ceu) return;
  const g = T.ceu; x.fillStyle = corDe(g, 2, 2); x.fillRect(-M, -M, W + M * 2, H + M * 2); const y0 = Math.min(0, base - 432 + 10); for (let u = (W < 640 ? -190 : 0) - 640; u < W + M; u += 640) x.drawImage(g, u, Math.max(-M, y0));
  x.fillStyle = corDe(g, 2, g.height - 2); x.fillRect(-M, Math.max(-M, y0) + g.height, W + M * 2, H); for (let i = -1; i * 640 < W + M; i++) x.drawImage(T.fundo, i * 640 + 60, base + 12 - 180);
  // a terra continua para os lados: o mesmo pedaço, espelhado de um em um
  const ty = PY + 14, th = T.predio.height - ty; for (let i = -Math.ceil(W / 600) - 1; i <= Math.ceil(W / 600) + 1; i++) { const px = V.cx - PX + i * 300; if (i % 2) { x.save(); x.translate(px + 300, 0); x.scale(-1, 1); x.drawImage(T.predio, 0, ty, 300, th, 0, base + 14, 300, th); x.restore(); } else x.drawImage(T.predio, 0, ty, 300, th, px, base + 14, 300, th); }
  T.pano = new Int32Array(x.getImageData(0, 0, W + M * 2, H + M * 2).data.buffer);
  const s = [], f = 20; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const d = Math.min(i, W - 1 - i, j, H - 1 - j); if (d < f && (1 - d / f) ** 1.6 * 16 > B4[(j % 4) * 4 + i % 4]) s.push(j * W + i); } T.sangue = Int32Array.from(s);
}
const corDe = (img, i, j) => { const [, x] = cria(1, 1); x.drawImage(img, -i, -j); const d = x.getImageData(0, 0, 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; };
function limpaCasa() { T.casa.d.set(T.limpa.d.subarray(0, 300 * (PY + 15))); }

// ================================================================ o que está no ar
const P = { t: 0 };
function zera() { Object.assign(P, { corpos: [], gotas: [], fx: [], commits: [], textos: [], po: [], tremor: 0, clarao: 0, coice: 9, chiado: 0, numero: '5', tecla: 9, manchas: 0, queimas: 0, branco: 0, falou: -20, combo: 0, apagou: 0, fim: 0, pose: '', zero: null, telas: PORTAS.map(() => 0), acesas: 0 }); if (T.casa) limpaCasa(); }
zera();
const pose = p => { P.pose = p; P.posou = P.t; };
const treme = f => { if (!V.calma) P.tremor = Math.min(1, P.tremor + f); };
const poe = (l, max, o) => { while (l.length >= (V.leve ? max * .35 : max)) l.shift(); l.push(o); };
const efeito = (n, w, q, x, y, vel = 24) => { const [a, c] = n.split(':'); poe(P.fx, 70, { f: c ? T[a][c] : T[a], w, q, x, y, t: 0, vel, l: Math.random() < .5 || n === 'faisca' ? 1 : -1 }); };
function texto(t, x, y, o = {}) { poe(P.textos, 14, { c: letras(t, o.tam || 20, o.cor || CREME), x, y, t: 0, dur: o.dur || .9, sobe: o.sobe ?? 26, seta: o.seta }); }
/** O andar em que se pisa nesta coluna, a partir de uma altura: nos buracos, é o de baixo. */
function piso(x, y) { for (let k = Math.min(3, Math.ceil(-y / AND + .02)); k > 0; k--) { const yk = -AND * k; if (yk < y - 1) continue; const a = Math.abs(x); if (k === 2 ? a > 21 : a < 97) return yk; } return 0; }
function respinga(x, y, cor, n, f = 1) { for (let i = 0; i < n; i++) poe(P.gotas, 130, { x, y, vx: sorteia(-90, 90) * f, vy: sorteia(-170, -20) * f, cor, r: Math.random() < .3 ? 3 : 2, t: 0 }); }
function mancha(x, y, cor, r) { if (P.manchas > 420) return; P.manchas++; const X = Math.round(PX + x), Y = Math.round(PY + y); Q.carimbaRet(T.casa, X - r, Y, r * 2, 1, cor, .62); Q.carimbaRet(T.casa, X - r + 1, Y - 1, r * 2 - 2, 1, cor, .62); }

const VOZ = { nico: 'n_', mika: 'm_', davi: 'd_' };
function diz(e, qual, espera = 7) { if (falando() || P.t - P.falou < espera) return; if (fala(VOZ[T.nome] + qual)) P.falou = P.t; }

/** Lê os avisos da regra. quando: a página também quer saber de alguns. */
function avisos(e, quando) {
  let caidos = 0, estouros = 0;
  for (const a of e.avisos) {
    if (a.k === 'morreu') {
      const b = a.b, cor = COR[b.tipo], y = b.voa ? b.y : b.y - b.alt / 2, longe = a.como === 'estouro' ? 1 : a.como === 'onda' ? .8 : .24; caidos++;
      poe(P.corpos, 80, { tipo: b.tipo, v: b.v, l: a.vx ? (a.vx > 0 ? -1 : 1) : b.lado, x: b.x, y: b.y, vx: lim((a.vx || 0) * longe + sorteia(-14, 14), -230, 230), vy: a.como === 'tiro' ? -40 : lim((a.vy || 0) * .9 - 40, -210, 40), q: 0, voa: b.voa, prof: b.prof || 0 });
      if (caidos < 9) { efeito('gosma' + (b.alt < 34 ? '_p:' : ':') + cor, b.alt < 34 ? 40 : 56, 6, b.x, y, 20); respinga(b.x, y, cor, caidos < 4 ? 5 : 2, longe > .5 ? 1.3 : 1); }
      if (P.commits.length < (V.leve ? 10 : 40)) P.commits.push({ x: b.x, y, vx: sorteia(-70, 70), vy: sorteia(-90, -20), t: -Math.random() * .1 });
      toca(b.alt > 54 && b.tipo !== 'zumbi' ? 'caiuFeio' : 'caiu', .5); if (b.tipo === 'dourado') { treme(.45); efeito('estouro_m', 168, 12, b.x, y); respinga(b.x, y, OURO, 16, 1.5); }
      const g = a.golpe; if (g === 12 || g === 25 || g === 50 || g === 100 || g === 200 || g === 400 || g === 800) { P.combo = P.t; texto('x' + g, lim(b.x, -80, 80), Math.min(y, -40) - 14, { tam: g >= 50 ? 30 : 20, cor: g >= 50 ? OURO : CREME, dur: 1 }); toca('ouro', .22, 1 + Math.min(.6, g / 400)); if (g >= 25) diz(e, um(['combo1', 'combo2']), 9); }
    } else if (a.k === 'estouro') {
      if (++estouros > 7) continue; const g = a.tam === 'g'; efeito(g ? 'estouro_m' : P.fx.length > 26 || a.raio < 24 ? 'estouro_mini' : 'estouro_p', g ? 168 : P.fx.length > 26 || a.raio < 24 ? 48 : 112, g ? 12 : P.fx.length > 26 || a.raio < 24 ? 10 : 11, a.x, a.y, 28);
      treme(g ? .3 : .05); toca(g ? 'estourao' : 'estouro', g ? .55 : .32); if (P.queimas < 70) { P.queimas++; Q.carimba(T.casa, T.queimado, 0, 0, Math.round(PX + a.x - 26), Math.round(PY + a.y - 26)); }
    } else if (a.k === 'tiro') { P.clarao = .05; P.coice = 0; P.fogo = a.arma; toca(a.arma, a.arma === 'bazuca' ? .5 : a.arma === 'compilador' ? .3 : .4); }
    else if (a.k === 'bateu') { if (P.fx.length < 50) efeito('faisca', 20, 4, a.x, a.y, 30); toca('bateu', .3); }
    else if (a.k === 'ajuda') toca('drone', .1);
    else if (a.k === 'nasceu') { if (a.b.porta > 0) P.telas[a.b.porta] = .2; else if (!a.b.porta) P.chiado = .13; if (a.b.tipo === 'dourado') { texto('LADRÃO DE COMMIT!', 0, TELA.y - 4, { cor: OURO, dur: 1.6, sobe: 6 }); toca('tique', .6, .8); diz(e, 'ouro', 3); } else toca('chiado', .12); }
    else if (a.k === 'pisou') { for (const s of [-1, 1]) poe(P.po, 40, { x: a.x + s * 4, y: a.y, vx: s * sorteia(14, 34), t: 0 }); if (e.etapa === 0 && a.y === -AND * 3 && e.saiu === 2) diz(e, 'zumbi', 0); }
    else if (a.k === 'mordida') { treme(.8); P.branco = .07; toca('mastiga', .9); toca('dor', .7); texto('NHAC!', lim(a.x * 1.6, -70, 70), a.y - 26, { dur: .9, sobe: 14 }); if (a.aviso) texto('A próxima tira 2 s!', 0, -96, { cor: OURO, dur: 1.8, sobe: 10 }); else texto('−2 segundos', 0, -96, { tam: 30, cor: RUBRO, dur: 1.3, sobe: 14 }); respinga(0, -34, RUBRO, 10); diz(e, 'dor', 13); }
    else if (a.k === 'escudo') { treme(.4); toca('escudo', .9); texto('TRY / CATCH', 0, -84, { cor: AGUA, dur: 1 }); }
    else if (a.k === 'ouro') { toca('ouro', .8); texto('CARTA GRÁTIS', lim(a.x, -70, 70), a.y - 30, { cor: OURO, dur: 1.3 }); }
    else if (a.k === 'fugiu') texto('Fugiu!', lim(a.x, -90, 90), a.y - 40, { dur: 1 });
    else if (a.k === 'zero') { P.numero = String(a.n); P.tecla = 0; treme(.35); toca('tecla', 1); P.chiado = .5; P.acesas = a.etapa; PORTAS.forEach((o, i) => { if (o.desde === a.etapa) { P.telas[i] = 1.1; efeito('estouro_mini', 48, 10, o.x, o.y - o.h / 2); } }); P.zero = { t: 0, n: String(a.n), caiu: false }; }
    else if (a.k === 'fim') { P.apagou = P.t; P.fim = P.t; treme(.6); }
    quando?.(a);
  }
  e.avisos.length = 0;
}

/** No fim da prova o computador cai e a horda desliga, de cima para baixo. */
function desliga(e) { let foi = 0; for (const b of e.bugs) { if (b.vida <= 0) continue; if (P.t - P.fim > .1 + (1 - lim(-b.y / 340, 0, 1)) * .75) { b.vida = 0; foi++; poe(P.corpos, 110, { tipo: b.tipo, v: b.v, l: b.lado, x: b.x, y: b.y, vx: sorteia(-40, 40), vy: sorteia(-120, -50), q: 0, voa: b.voa, prof: b.prof || 0 }); if (Math.random() < .5) efeito('estouro_mini', 48, 10, b.x, b.voa ? b.y : b.y - b.alt / 2); respinga(b.x, b.y - 20, COR[b.tipo], 2); toca('caiu', .4); } } if (foi) { e.bugs = e.bugs.filter(b => b.vida > 0); treme(.06); } }

function mexe(dt) {
  P.t += dt; P.tremor = Math.max(0, P.tremor - dt * 1.9); P.clarao -= dt; P.coice += dt; P.chiado -= dt; P.tecla += dt; P.branco -= dt; for (let i = 0; i < P.telas.length; i++) P.telas[i] -= dt;
  for (const c of P.corpos) {
    const t = T[c.tipo], ar = c.tipo === 'nulo'; c.q += dt * (ar ? 12 : 17); if (ar) { c.y -= dt * 34; c.x += c.vx * dt * .3; if (c.q >= t.mx.n + 3) c.foi = true; continue; }
    c.vy += 620 * dt; c.x += c.vx * dt; const y = c.y + c.vy * dt, ch = piso(c.x, c.y - 1); if (Math.abs(c.x) > LADO - 8) { c.x = Math.sign(c.x) * (LADO - 8); c.vx *= -.35; }
    if (y >= ch) { if (c.y < ch - .5) { c.vy *= -.2; if (c.vy > -30) c.vy = 0; } c.y = ch; c.vx *= Math.exp(-dt * 8); if (c.vy > 0) c.vy = 0; } else c.y = y;
    if (c.q >= t.mx.n && c.y >= ch - .5) { c.foi = true; if (Math.abs(c.x) > 13 || c.y < -4) carimba(c); }
  }
  for (const g of P.gotas) { g.t += dt; g.vy += 700 * dt; g.x += g.vx * dt; const y = g.y + g.vy * dt, ch = piso(g.x, g.y); if (y >= ch || Math.abs(g.x) > LADO - 1) { if (Math.abs(g.x) < LADO - 1) mancha(g.x, ch + (Math.random() * 3 | 0), g.cor, g.r); g.foi = true; } g.y = y; }
  for (const f of P.fx) f.t += dt; for (const p of P.po) { p.t += dt; p.x += p.vx * dt; p.vx *= Math.exp(-dt * 6); p.y -= dt * 7; } for (const x of P.textos) x.t += dt;
  const ax = V.alvo.x - V.cx, ay = V.alvo.y - V.base; for (const c of P.commits) { c.t += dt; if (c.t < 0) continue; if (c.t < .22) { c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 300 * dt; } else { const k = Math.min(1, dt * (6 + (c.t - .22) * 40)); c.x += (ax - c.x) * k; c.y += (ay - c.y) * k; if (Math.hypot(ax - c.x, ay - c.y) < 9 || c.t > 1.2) { c.foi = true; P.chegou = P.t; toca('commit', .16); } } }
  for (const k of ['corpos', 'gotas', 'commits']) if (P[k].some(o => o.foi)) P[k] = P[k].filter(o => !o.foi);
  P.fx = P.fx.filter(f => f.t * f.vel < f.q); P.po = P.po.filter(p => p.t < .4); P.textos = P.textos.filter(x => x.t < x.dur);
}
/** Quem cai fica no chão do andar: a pilha cresce junto com a horda. */
function carimba(c) { const t = T[c.tipo], m = t.mx, l = c.l; Q.carimba(T.casa, t.x, m.n - 1, c.v % m.l, Math.round(PX + c.x) - (l > 0 ? m.cx : m.w - m.cx), Math.round(PY + c.y + c.prof * 3) - PE_(c.tipo) - m.cy, l < 0, FRIO); }
const PE_ = n => PE[n] ?? 20;

// ================================================================ o quadro
const ligaTela = c => Q.folha(c);
const sx = x => Math.round(V.cx + x), sy = y => Math.round(V.base + y);
function bicho(b, e) {
  const t = T[b.tipo], m = t.m, vira = b.lado < 0, q = Math.floor(b.f) % m.n, v = b.v % m.l; let x = sx(b.x), y = sy(b.y + (b.voa ? 0 : b.prof * 3)); if (b.tonto > 0 && !e.fim) x += Math.floor(P.t * 20) % 2 ? 1 : -1;
  if (b.porta >= 0 && b.idade < .26) {   // saindo do vidro: pequeno e só luz, depois inteiro
    const o = PORTAS[b.porta], k = b.idade < .09 ? .45 : b.idade < .18 ? .72 : 1, w = Math.round(m.w * k), h = Math.round(m.h * k), py = sy(o.y + 6 - (1 - k) * 12); if (k < 1) Q.estica(t.f, q, v, x - (w >> 1), py - h, w, h, vira, LUZ); else Q.cola(t.f, q, v, x - (w >> 1), py - h, vira); return;
  }
  if (!b.voa && b.y > -AND * b.andar - 1) Q.ret(x - b.hw, y, b.hw * 2, 2, 'rgba(8,5,20,.42)');
  Q.cola(t.f, q, v, x - (vira ? m.w - m.cx : m.cx), y - (b.voa ? 0 : PE[b.tipo]) - m.cy, vira, b.dor > 0 ? LUZ : 0);
  if (b.tipo === 'dourado' && (P.t * 9 | 0) % 2) { const a = P.t * 7 + b.id; Q.ret(Math.round(x + Math.cos(a) * 15), Math.round(y - 17 + Math.sin(a * 1.7) * 14), 2, 2, '#ffffff'); }
}
function corpo(c) { const t = T[c.tipo], m = t.mx, q = Math.min(m.n - 1, Math.floor(c.q)), l = c.l; if (c.tipo === 'nulo' && c.q > m.n - 4) { if ((P.t * 24 | 0) % 2) return; } Q.cola(t.x, q, c.v % m.l, sx(c.x) - (l > 0 ? m.cx : m.w - m.cx), sy(c.y + c.prof * 3) - (c.voa ? (c.y > -1 ? 26 : 12) : PE[c.tipo]) - m.cy, l < 0); }

function monitor(e) {
  const x = sx(TELA.x), y = sy(TELA.y), w = TELA.w, h = TELA.h, vivo = !P.apagou, alto = P.numero.length, r = (i, j, l, a, c) => Q.ret(x + i, y + j, l, a, c); Q.janela(x, y, w, h); r(0, 0, w, h, vivo ? (alto > 3 ? '#2a1026' : '#0c1f2c') : '#0a0912');
  if (!vivo) { const k = P.t - P.apagou; if (k < .5) { const a = Math.max(1, Math.round(h * (1 - k * 6))); r(0, (h - a) >> 1, w, a, CREME); } else if (k < .8) { const a = Math.round(w * (1 - (k - .5) * 3.4)); r((w - a) >> 1, h >> 1, a, 1, CREME); } }
  else {
    const c = alto > 3 ? '#4a1c3c' : '#16394a'; for (let j = 0; j < 4; j++) r(6 + (j % 2) * 8, 34 + j * 4, [46, 62, 30, 54][j], 1, c); for (const [a, l] of [[4, 22], [30, 9], [43, 30]]) r(a, 5, l, 2, c);
    const n = P.tecla < 9 && P.tecla > .02 && P.tecla < .5 && (P.tecla * 22 | 0) % 2 ? RUBRO : alto > 1 ? OURO : '#8cf03c'; Q.cola(letras('zumbis=', 20, CREME, ''), 0, 0, x, y + 13); const num = letras(P.numero, 30, n, ''), sal = P.tecla < .18 ? Math.round((1 - P.tecla / .18) * 5) : 0; Q.cola(num, 0, 0, x + 54, y + 4 - sal);
    if ((P.t * 2.4 | 0) % 2 === 0) r(Math.min(w - 4, 55 + num.w), 13, 3, 16, CREME);
    if (P.chiado > 0) for (let i = 0; i < 14; i++) { const cor = um(['rgba(255,243,214,.75)', 'rgba(63,227,205,.6)', 'rgba(140,240,60,.5)']); r(Math.round(sorteia(-10, w)), Math.floor(sorteia(0, h)), Math.round(sorteia(6, 46)), 1, cor); }
    for (let j = 0; j < h; j += 2) r(0, j, w, 1, 'rgba(5,4,14,.26)'); r(0, (P.t * 26 | 0) % (h + 14) - 8, w, 6, 'rgba(255,243,214,.09)');
  }
  Q.janela(); if (vivo) telinhas();
}
/** As outras telas do prédio, quando a horda descobre que também dá para sair por elas. */
function telinhas() {
  PORTAS.forEach((o, i) => { if (!i || o.desde > P.acesas || !P.acesas) return; const x = sx(o.x - o.w / 2), y = sy(o.y - o.h), f = P.telas[i] > 0, r = o.andar === 1;
    for (let j = 0; j < o.h; j++) { const c = r ? Math.round(Math.sqrt(Math.max(0, (o.h / 2) ** 2 - (j - o.h / 2 + .5) ** 2)) * o.w / o.h) : o.w / 2, n = (j * 7 + (P.t * 13 | 0) * 5) % 11; Q.ret(Math.round(x + o.w / 2 - c), y + j, Math.round(c * 2), 1, f ? (n < 4 ? '#fff3d6' : n < 7 ? '#8cf03c' : '#143a20') : n < 1 ? '#8cf03c' : j % 2 ? '#1c5a2c' : '#143f22'); } });
}

/** Quem joga tem um contorno claro em volta: no meio de cem zumbis, o olho acha na hora. Cada pose é montada uma vez e guardada. */
function recorta(d, q, r, x, y, arma = -1, col = 0, k = 0, oy = 0) {
  const l = T.eu.prontos, n = (d > 0 ? 1 : 0) + 2 * (q + 10 * (r + 6 * (arma + 1 + 5 * (col + 31 * (k + 3 * oy))))); let f = l.get(n);
  if (!f) { if (l.size > 260) l.clear(); f = Q.contorna([[T.eu.corpo, q, r, 1, 1, d < 0], ...(arma < 0 ? [] : [[T.eu.braco[arma], col, k, 1, 1 + oy, d < 0]])], 98, 82, CREME); l.set(n, f); } Q.cola(f, 0, 0, x - 49, y - 77);
}
function heroi(e) {
  const d = e.lado, s = Math.sin(e.ang), c = Math.abs(Math.cos(e.ang)), up = lim(Math.round(Math.atan2(-s, c) * 180 / Math.PI / 5) * 5, -60, 90), col = (up + 60) / 5, x = sx(0), y = sy(0), arma = ARMAS_.indexOf(e.arma); Q.ret(x - 14, y, 28, 2, 'rgba(8,5,20,.5)');
  const q = Math.floor(P.t * 7) % 8, oy = [0, 0, 1, 1, 1, 1, 0, 0][q];
  if (P.pose) { const k = Math.floor((P.t - P.posou) * 11), v = P.pose === 'vence'; recorta(d, v ? k % 10 : Math.min(9, k), v ? 4 : 5, x, y); return; }
  if (e.dor > .12) { recorta(d, (P.t * 14 | 0) % 2, 3, x, y); return; }
  if (e.invul > 0 && e.mordidas && (P.t * 16 | 0) % 2) return;
  recorta(d, q, up < -12 ? 0 : up < 38 ? 1 : 2, x, y, arma, col, P.coice < .05 ? 1 : P.coice < .1 ? 2 : 0, oy);
  const m = MED.cano[e.arma][col], bx = x + Math.round(m[0]) * d, by = y + Math.round(m[1]) + oy; P.cano = { x: bx, y: by };
  if (P.clarao > 0) Q.cola(T.clarao, col, arma * 2 + (e.tiros % 2), bx - 28, by - 28, d < 0);
  if (e.escudo >= 1) Q.cola(T.escudo, 0, 0, x - 33, y - 64, false, 0, .75 + Math.sin(P.t * 5) * .2);
}

const ONDAS = new Map();
/** A onda do modem: três arcos que crescem. Cada tamanho e direção é desenhado uma vez só. */
function onda(h, a) {
  const n = Math.round(h / 5), g = Math.round(a / (Math.PI / 24)), k = n * 1000 + g; let c = ONDAS.get(k); if (c) return c; if (ONDAS.size > 150) ONDAS.clear(); const r = n * 5, t = r + 14, L = t * 2, d = new Int32Array(L * L), an = g * Math.PI / 24;
  for (const [v, cor] of [[0, '#e8fdff'], [-4, '#7de8ff'], [-8, '#3b9fd6']]) { const p = Q.cor(cor).p, z = v ? 1 : 2; for (let i = -r; i <= r; i += .5) { const b = v + (1 - (i / r) ** 2) * r * .34 - r * .2, x = Math.round(t + Math.cos(an) * b - Math.sin(an) * i), y = Math.round(t + Math.sin(an) * b + Math.cos(an) * i); for (let j = 0; j < z; j++) for (let u = 0; u < z; u++) d[(y + j) * L + x + u] = p; } }
  c = Q.nova(d, L, L, L); ONDAS.set(k, c); return c;
}
/** Mais um zero no código: o número velho aparece e o zero vermelho cai do lado dele. */
function maisUmZero(dt) {
  const z = P.zero; if (!z) return; z.t += dt; if (z.t > 1.9) { P.zero = null; return; } if (z.t > 1.55 && (P.t * 24 | 0) % 2) return;
  const a = letras('zumbis = ' + z.n.slice(0, -1), 30, CREME), b = letras('0', 40, RUBRO), x = (V.W - a.w - b.w + 7) >> 1, y = sy(-206), k = Math.min(1, Math.max(0, z.t - .12) / .16); Q.cola(a, 0, 0, x, y);
  if (z.t > .12) Q.cola(b, 0, 0, x + a.w - 7, Math.round(y - 9 - (1 - k * k) * 90)); if (k >= 1 && !z.caiu) { z.caiu = true; treme(.35); toca('tranco', .6); }
}
function balas(e) {
  for (const b of e.balas) {
    const x = sx(b.x), y = sy(b.y); if (b.arma === 'modem') { const c = onda(9 + b.foi * .17 * (1 + (e.p.pierce || 0) * .18), b.a); Q.cola(c, 0, 0, x - c.w / 2, y - c.h / 2, false, 0, lim(1.25 - b.foi / 330, .25, 1)); continue; }
    const img = b.arma === 'bazuca' ? T.foguete : b.arma === 'compilador' ? T.traco : T.bala, c = Math.cos(b.a), s = Math.sin(b.a); if (b.arma === 'bazuca') { if (Math.random() < .7) poe(P.po, 60, { x: b.x - c * 12, y: b.y - s * 12, vx: sorteia(-12, 12), t: 0 }); } else for (let i = 1; i < 4; i++) { const p = Math.min(b.foi, i * 5 + 4); Q.ret(Math.round(x - c * p), Math.round(y - s * p), 2, 2, b.aux ? AGUA : b.arma === 'compilador' ? '#7de8ff' : OURO, .5 - i * .12); }
    Q.gira(img, x, y, b.a);
  }
}
function mira(e, o) {
  if (P.pose || e.fim || o.atrai || !P.cano) return; const c = Math.cos(e.ang), s = Math.sin(e.ang), anda = e.mira.atira ? (P.t * 60) % 12 : 0, cor = e.mira.atira ? OURO : CREME;
  for (let d = 16 + anda; d < 230; d += 12) Q.ret(Math.round(P.cano.x + c * d) - 1, Math.round(P.cano.y + s * d) - 1, 2, 2, cor, (e.mira.atira ? .5 : .32) * (1 - d / 250));
  if (!o.dedo && o.mouse) { const x = sx(e.mira.x), y = sy(e.mira.y), g = P.coice < .08 ? 7 : 5; for (const [t, k] of [[1, TINTA], [0, cor]]) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) Q.ret(x + i * g - (i ? 2 : 1) - t, y + j * g - (j ? 2 : 1) - t, (i ? 4 : 2) + t * 2, (j ? 4 : 2) + t * 2, k); }
}

function desenha(e, dt, o = {}) {
  mexe(dt); const f = P.tremor ** 2 * 9, ox = Math.round(sorteia(-f, f)), oy = Math.round(sorteia(-f, f)); Q.comeca(ox, oy);
  Q.fundo(T.pano, V.W + 16, 8); const nv = Math.floor(P.t * 3) % 640, ny = Math.max(4, V.base - 424); for (let i = -1; i * 640 < V.W + 640; i++) Q.cola(T.nuvens, 0, 0, i * 640 + nv, ny);
  Q.parede(T.casa, V.cx - PX, V.base - PY); monitor(e);
  for (const p of P.po) { const r = p.t < .15 ? 3 : p.t < .28 ? 2 : 1; Q.ret(sx(p.x) - (r >> 1), sy(p.y) - r, r, r, 'rgba(190,176,214,.7)'); }
  for (const c of P.corpos) corpo(c);
  const l = e.bugs; for (let i = 1; i < l.length; i++) { const b = l[i], z = b.prof; let j = i - 1; while (j >= 0 && l[j].prof > z) { l[j + 1] = l[j]; j--; } l[j + 1] = b; }   // quem está mais perto fica na frente
  for (const b of l) if (b.vida > 0) bicho(b, e);
  if (T.eu) heroi(e);
  e.ajudantes.forEach((d, i) => { const m = MED.estagiario, k = Math.cos(d.a) < 0 ? -1 : 1; Q.cola(T.estagiario, (P.t * 14 + i * 3 | 0) % 6, 0, sx(d.x) - (k > 0 ? m.cx : m.w - m.cx), sy(d.y) - m.cy, k < 0); });
  balas(e); for (const g of P.gotas) Q.ret(sx(g.x), sy(g.y), g.r, g.r, g.cor);
  for (const q of P.fx) Q.cola(q.f, Math.min(q.q - 1, Math.floor(q.t * q.vel)), 0, sx(q.x) - (q.w >> 1), sy(q.y) - (q.w >> 1), q.l < 0);
  mira(e, o); Q.comeca(0, 0); if (!o.atrai) maisUmZero(dt);
  for (const t of P.textos) { const k = t.t / t.dur, y = t.y - (1 - (1 - Math.min(1, t.t * 3)) ** 3) * t.sobe; if (k > .75 && (P.t * 24 | 0) % 2) continue; Q.cola(t.c, 0, 0, lim(sx(t.x) - (t.c.w >> 1), 2, V.W - t.c.w - 2), Math.max(2, sy(y) - (t.c.h >> 1))); if (t.seta) { const ax = sx(t.x), ay = sy(y) + (t.c.h >> 1) + ((P.t * 3 | 0) % 2); for (let i = 0; i < 4; i++) Q.ret(ax - 4 + i, ay + i, 8 - i * 2, 1, CREME); } }
  for (const c of P.commits) if (c.t >= 0) Q.cola(T.commit, (P.t * 12 + c.vx | 0) % 2 ? 1 : 0, 0, sx(c.x) - 5, sy(c.y) - 5);
  const v = e.fim ? 0 : e.dor > 0 ? e.dor / .45 : e.tempo < 10 && !o.atrai ? (V.calma ? .2 : .1 + .25 * (1 - e.tempo % 1)) : 0; if (v > 0 && T.sangue) Q.pontos(T.sangue, RUBRO, Math.min(1, v)); Q.mostra();
}
const estado = P;
const parado = () => P.branco > 0;   // a mordida congela a luta por um instante

return { V, carrega, veste, esquenta, letras, ajeita, zera, pose, treme, texto, avisos, desliga, ligaTela, desenha, estado, parado };
})();
M.desafio = (() => {
/* As telas do desafio dos 60 segundos: começo, cartas, nota e o recado para o próximo. */
const { nova, passo, robo, escolhe, progresso, SEGUNDOS } = M.regra;
const P = M.pinta;
const S = M.som;

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], num = n => n.toLocaleString('pt-BR'), zumbis = n => num(n) + (n === 1 ? ' zumbi' : ' zumbis'), lim = (v, a, b) => (v < a ? a : v > b ? b : v), PASSO = 1 / 60;
const guarda = { le() { try { return JSON.parse(localStorage.getItem('desafio')) || {}; } catch { return {}; } }, poe(o) { try { localStorage.setItem('desafio', JSON.stringify({ ...guarda.le(), ...o })); } catch { /* sem memória: joga igual */ } } };
const BUSCA = new URLSearchParams(location.search), TETO = 3000, META = lim(Math.floor(+BUSCA.get('n')) || 0, 0, TETO), PREVIA = !!window.PREVIA;
/** Tem Samsung que diz ter mouse: por isso o nome do aparelho vale mais que a pergunta sobre o ponteiro. */
const DEDO = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform)) || matchMedia('(pointer: coarse)').matches;
const NO_AR = 'https://bigwesleygames.github.io/bugshot/desafio/', AQUI = PREVIA ? NO_AR : location.href.split(/[?#]/)[0], JOGO = AQUI.replace(/desafio\/(index\.html)?$/, '');

// ================================================================ textos
const CARTAS = {
  multi: ['Ctrl+C Ctrl+V', 'Sai um tiro a mais de cada vez.'], pierce: ['Regex', 'O tiro atravessa mais 2 zumbis. Ninguém sabe como funciona.'], rate: ['Sprint', 'Atira mais rápido. O prazo é amanhã.'], damage: ['Teclado Mecânico', 'Cada tiro machuca mais. Clac clac clac.'],
  blast: ['Efeito Dominó', 'Zumbi derrubado explode e fere quem está perto.'], bounce: ['Ping', 'O tiro acerta um zumbi e pula para outro.'], intern: ['Estagiário', 'Um drone que atira sozinho. Pago em experiência.'], shield: ['Try / Catch', 'Segura uma mordida por você. Depois recarrega.'], overtime: ['Hora Extra', 'Mais 5 segundos no relógio.'],
  compilador: ['Compilador', 'Arma nova: metralha sem parar.'], bazuca: ['Bazuca', 'Arma nova: explode o problema e o prédio.'], modem: ['Modem 56k', 'Arma nova: uma onda que atravessa todo mundo e empurra.'],
  m_fork: ['Fork Bomb', 'Combinação! De 5 em 5 tiros, abre um leque.'], m_rocket: ['Build Completo', 'Combinação! Um foguete grátis a cada 10 tiros.'],
};
/** Duas cartas mudam de efeito conforme a arma. */
const COM = { bazuca: { pierce: 'A explosão fica maior. Ninguém sabe como funciona.', bounce: 'A explosão pula para outro zumbi.' }, modem: { pierce: 'A onda fica maior e mais forte. Ninguém sabe como funciona.', bounce: 'A onda bate na parede e volta.' } };
const ZEROS = ['Digitei 5 zumbis. Testa aí.', 'Ops. Escapou um zero.', 'Outro zero! A tecla travou!', 'Eu juro que soltei a tecla.', 'Cinquenta mil. Desculpa.'];
/** 550 zumbis passam de ano; a nota 10 pede uns 1.650. */
const nota = n => Math.min(10, Math.round(20 * Math.log(1 + n / 60) / Math.log(1 + 1800 / 60)) / 2), PASSA = 550;
const DALVA = [[3, 'dalva_ironica', 'O nome na prova está certo. É um começo.'], [5, 'dalva_neutro', 'Os zumbis agradecem a colaboração.'], [7, 'dalva_neutro', 'Recuperação. Mesma sala, mesmos zumbis.'], [8.5, 'dalva_ironica', 'Passou. Não espalhe que foi fácil.'], [10, 'dalva_feliz', 'Muito bom. Agora faça isso com o código.'], [99, 'dalva_feliz', 'Dez. Vou fingir que não foi sorte.']];

// ================================================================ tamanho da tela
const tela = $('#tela'), fina = document.createElement('canvas'), palco = $('#palco'); let esc = 1, m = 0, ctxTela = null, dx = 0;
/** Um pixel da arte vale um número inteiro de pixels do aparelho. Quando não cabe, amplia além da conta e reduz com suavidade. */
function mede() {
  const d = devicePixelRatio || 1, w = palco.clientWidth * d, h = palco.clientHeight * d, s0 = Math.min(w / 262, h / 440); let s = s0; m = P.V.leve ? 0 : Math.ceil(s0); for (const k of [Math.ceil(s0), Math.floor(s0)]) if (k >= 1 && w / k >= 250 && h / k >= 424 && s0 / k < 1.16) { s = k; m = 0; break; }
  const W = Math.min(1400, Math.ceil(w / s)), H = Math.ceil(h / s), sobra = Math.max(0, H - 462), base = H - Math.round(lim(24 + sobra * .42, 14, 96)); esc = s / d;
  fina.width = W; fina.height = H; tela.width = W * (m || 1); tela.height = H * (m || 1); ctxTela = m ? tela.getContext('2d', { alpha: false }) : null; if (m) ctxTela.imageSmoothingEnabled = false; tela.style.width = W * esc + 'px'; tela.style.height = H * esc + 'px'; tela.classList.toggle('lisa', !!m); dx = Math.floor((w - W * s) / 2) / d; tela.style.left = dx + 'px';
  P.ligaTela(m ? fina : tela); P.ajeita(W, H, base); const r = $('#bugs').getBoundingClientRect(); P.V.alvo = r.width ? { x: (r.left - 8 - dx) / esc, y: (r.top + r.height * .55) / esc } : { x: W - 14, y: 26 }; document.documentElement.style.setProperty('--chao', (H - base) * esc + 'px'); document.documentElement.style.setProperty('--monitor', (base - 402) * esc + 'px');
}

// ================================================================ o dedo
const mira = { x: 60, y: -150, atira: false }, ponto = { x: 60, y: -120 }, dedos = new Map(), dono = () => { let d; for (const p of dedos.values()) d = p; return d; }; let mouse = false, firme = 0;
/** Acima do chão, aponta-se o alvo. Na terra embaixo do prédio, o polegar vira um ponteiro de relógio: escorregar para o lado varre a tela inteira. */
function aponta(cx, cy) { const x = (cx - dx) / esc - P.V.cx, y = cy / esc - P.V.base, t = lim((y + 4) / 20, 0, 1), k = t * t * (3 - 2 * t), eixo = -31 + k * (P.V.H - P.V.base + 45); ponto.x = x; ponto.y = y; mira.x = x; mira.y = -31 + (y - eixo); }
palco.addEventListener('pointerdown', ev => { if (ev.target !== tela || (ev.pointerType === 'mouse' && ev.button)) return; ev.preventDefault(); mouse = ev.pointerType === 'mouse'; try { tela.setPointerCapture(ev.pointerId); } catch { /* o dedo já saiu */ } if (ev.isPrimary) dedos.clear(); dedos.delete(ev.pointerId); dedos.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); aponta(ev.clientX, ev.clientY); mira.atira = true; firme = 0; });
palco.addEventListener('pointermove', ev => { const d = dedos.get(ev.pointerId); if (d) { d.x = ev.clientX; d.y = ev.clientY; } if (ev.pointerType === 'mouse') { mouse = true; if (ev.target === tela) aponta(ev.clientX, ev.clientY); } else if (d && d === dono()) aponta(d.x, d.y); });
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) palco.addEventListener(n, ev => { if (!dedos.delete(ev.pointerId)) return; const d = dono(); if (d) aponta(d.x, d.y); else if (!tecla) mira.atira = false; });
for (const n of ['touchstart', 'touchmove']) tela.addEventListener(n, ev => ev.preventDefault(), { passive: false });   // sem lupa, sem puxar a página
addEventListener('contextmenu', ev => { if (ev.target === tela) ev.preventDefault(); }); let tecla = false, giro = 0; const GIRO = { arrowleft: 1, a: 1, arrowright: -1, d: -1 };
addEventListener('keydown', ev => { if (ev.repeat || ev.ctrlKey || ev.metaKey || ev.altKey) return; const k = ev.key.toLowerCase(); if (modo === 'mesa' && '123'.includes(k)) return pegaCarta(+k - 1); if (k === 'm') return somLiga(!som); if ((k === 'escape' || k === 'p') && (modo === 'joga' || modo === 'mesa')) return pausa(true); if ((k === 'escape' || k === 'p') && modo === 'pausa') return volta(); if (GIRO[k] && modo === 'joga') { ev.preventDefault(); giro = GIRO[k]; } if (k === ' ' && modo === 'joga') { ev.preventDefault(); tecla = true; mira.atira = true; } });
/** A mira anda em volta de quem joga, do chão de um lado ao chão do outro. */
function gira(dt) { const a = lim(Math.atan2(-31 - mira.y, mira.x) + (mira.y > -31 && mira.x < 0 ? 2 * Math.PI : 0) + giro * dt * 2.6, -.3, Math.PI + .3); mira.x = ponto.x = Math.cos(a) * 130; ponto.y = mira.y = -31 - Math.sin(a) * 130; }
addEventListener('keyup', ev => { if (GIRO[ev.key.toLowerCase()] === giro) giro = 0; if (ev.key === ' ') { tecla = false; if (!dedos.size) mira.atira = false; } });

// ================================================================ partida
let modo = 'carrega', e = nova(), bot = {}, quem = guarda.le().quem || 'nico', som = guarda.le().som !== false, sobra = 0, ant = 0, ritmo = 16, mostrou = {}, falta = 0, refaz = false;
if (!['nico', 'mika', 'davi'].includes(quem)) quem = 'nico';
const muda = n => { modo = n; document.body.dataset.modo = n; for (const id of ['abre', 'mesa', 'fim', 'pausa']) $('#' + id).hidden = id !== n; };
/** A tela de abertura já começa no meio da bagunça, com um robô jogando atrás. */
function vitrine() { e = nova(); bot = {}; for (let i = 0; i < 60 * 24; i++) { passo(e, PASSO, robo(e, 1, bot)); if (e.mesa) escolhe(e, Math.floor(Math.random() * e.mesa.length)); } e.avisos.length = 0; P.zera(); P.estado.numero = '500'; muda('abre'); }
async function comeca() {
  S.liga(); S.volume(som); S.dorme(false); S.cala(); const v = { nico: 'n_', mika: 'm_', davi: 'd_' }[quem]; S.prepara(['combo1', 'combo2', 'dor', 'ouro', 'zumbi'].map(n => v + n).concat('continua')); if (som) S.musica(); S.ritmo(1); fez('jogou');
  e = nova(); P.zera(); sobra = 0; mostrou = {}; mira.atira = false; mira.x = 60; mira.y = -150; dedos.clear(); firme = 0; muda('joga'); mede(); $('#dica').hidden = false; $('#passou').hidden = true; conta(true); P.texto('VOCÊ', 0, -92, { cor: '#fff3d6', dur: 2.6, sobe: 0, seta: true }); setTimeout(() => { if (modo === 'joga') balao(0); }, 250); segura();
}
/** O gesto de voltar do celular pausa a prova em vez de jogar tudo fora. */
function segura() { if (PREVIA || history.state?.prova) return; try { history.pushState({ prova: 1 }, ''); } catch { /* segue sem isso */ } }
addEventListener('popstate', () => { if (leva.open) { leva.close(); segura(); } else if (modo === 'joga' || modo === 'mesa') { pausa(true); segura(); } else if (modo === 'acabou') segura(); else if (modo === 'pausa' || modo === 'fim') sai(); });
/** Larga a prova no meio e volta para a tela de começo. */
function sai() { S.cala(); S.musica(false); S.dorme(false); vitrine(); }
let donde = 'joga'; function pausa(deVez) { if (modo !== 'joga' && !(deVez === true && modo === 'mesa')) return; donde = modo; muda('pausa'); S.dorme(true); mira.atira = false; dedos.clear(); $('#continua').focus({ preventScroll: true }); }
/** A carta pode ter sido sorteada bem na hora da pausa: nesse caso a mesa abre agora. */
function volta() { if (modo !== 'pausa') return; muda(donde); S.dorme(false); abriu = performance.now(); if (donde === 'joga' && e.mesa) poeMesa(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) { pausa(); S.dorme(true); } else if (modo !== 'pausa') S.dorme(false); }); addEventListener('blur', () => { tecla = false; giro = 0; mira.atira = false; dedos.clear(); pausa(); });
const vibra = p => { if (som && !P.V.calma && navigator.userActivation?.hasBeenActive !== false) try { navigator.vibrate?.(p); } catch { /* sem motor */ } };

/** Quem está no computador fala: o rosto, a frase e o número novo. */
let tBalao = 0; function balao(i) { const b = $('#balao'), r = quem === 'davi' ? 'nico' : 'davi'; $('#balao img').src = arte(`r_${r}_${i ? 'susto' : 'neutro'}`); $('#balao p').textContent = ZEROS[i]; b.hidden = false; b.classList.remove('entra'); void b.offsetWidth; b.classList.add('entra'); clearTimeout(tBalao); tBalao = setTimeout(() => { b.hidden = true; }, 2300); }
const arte = n => window.ARTES?.[n] || `img/${n}.webp`;
function quando(a) {
  if (modo === 'abre') return;
  if (a.k === 'zero') { balao(a.etapa); S.ritmo([1, 1.02, 1.05, 1.1, 1.16][a.etapa]); vibra(25); }
  else if (a.k === 'mesa') setTimeout(poeMesa, 180);
  else if (a.k === 'mordida') { const t = $('#tempo'); t.classList.remove('dor'); void t.offsetWidth; t.classList.add('dor'); vibra([50, 30, 50]); }
  else if (a.k === 'estouro' && a.tam === 'g') vibra(10);
  else if (a.k === 'ouro') vibra(20);
  else if (a.k === 'fim') acaba();
}

// ================================================================ cartas
let abriu = 0;
function poeMesa() {
  if (!e.mesa || modo !== 'joga') return; muda('mesa'); mira.atira = false; giro = 0; S.toca('mesa', .9); $('#mesa h2').textContent = e.deOuro ? 'Carta grátis!' : 'Escolha uma carta'; const l = $('#cartas'); l.replaceChildren();
  e.mesa.forEach((k, i) => { const [n, d] = CARTAS[k], b = document.createElement('button'), arma = ['compilador', 'bazuca', 'modem'].includes(k), junta = k.startsWith('m_'); b.className = 'carta' + (arma ? ' arma' : junta ? ' junta' : ''); b.style.setProperty('--n', i); const im = new Image(); im.src = arte('c_' + k); im.alt = ''; const t = document.createElement('span'), nome = document.createElement('b'), diz = document.createElement('small'); nome.textContent = n + (e.p[k] ? ' x' + (e.p[k] + 1) : ''); diz.textContent = COM[e.arma]?.[k] || d; t.append(nome, diz); b.append(im, t); b.addEventListener('click', () => pegaCarta(i)); l.append(b); });
  abriu = performance.now(); if (!DEDO) l.firstChild.focus({ preventScroll: true });
}
function pegaCarta(i) {
  if (modo !== 'mesa' || performance.now() - abriu < 380 || !e.mesa?.[i]) return; const b = $('#cartas').children[i]; b.classList.add('fica'); $('#mesa').classList.add('foi'); S.dorme(false); S.toca('escolhe', .9); S.toca('nivel', .5); vibra(15); const k = e.mesa[i], p = e; abriu = performance.now() + 9e5;
  setTimeout(() => { $('#mesa').classList.remove('foi'); if (e !== p) return; escolhe(e, i); if (k === 'overtime') P.texto('+5 s', 0, -90, { tam: 30, cor: '#3fe3cd', dur: 1.2 }); else P.texto(CARTAS[k][0], 0, -92, { cor: '#ffd23f', dur: 1.1 }); sobra = 0; if (modo === 'pausa') { donde = 'joga'; return; } muda('joga'); mira.atira = dedos.size > 0 || tecla; if (document.hidden) pausa(); }, 240);   // quem ficou com um dedo na tela continua atirando
}

// ================================================================ placar
const poeTexto = (id, t) => { if (mostrou[id] !== t) { mostrou[id] = t; $('#' + id).textContent = t; } };
function conta(tudo) {
  const t = e.tempo, s = t > 9.95 ? String(Math.ceil(t)) : t.toFixed(1).replace('.', ','); poeTexto('tempo', s); poeTexto('bugs', num(e.mortos)); const f = Math.round(progresso(e) * 100); if (mostrou.f !== f) { mostrou.f = f; $('#falta i').style.width = f + '%'; $('#falta').classList.toggle('quase', f >= 75); }
  const ruim = t <= 10; if (mostrou.ruim !== ruim) { mostrou.ruim = ruim; $('#tempo').classList.toggle('ruim', ruim); } if (ruim && modo === 'joga' && Math.ceil(t) !== falta) { falta = Math.ceil(t); if (falta > 0) S.toca(falta < 4 ? 'coracao' : 'tique', falta < 4 ? .9 : .35); }
  if (META) { poeTexto('metas', e.mortos > META ? 'Você passou!' : e.mortos === META ? 'Empatou!' : `Meta: ${num(META)}`); if (!tudo && e.mortos > META && !mostrou.passou) { mostrou.passou = true; $('#passou').hidden = false; S.toca('passou', 1); setTimeout(() => { $('#passou').hidden = true; }, 1500); } }
}

// ================================================================ fim da prova
function acaba() {
  modo = 'acabou'; document.body.dataset.modo = 'acabou'; mira.atira = false; $('#dica').hidden = true; $('#balao').hidden = true; S.toca('sinal', 1); S.musica(false); vibra([80, 40, 80]); fez('terminou'); const n = nota(e.mortos); $('#sinal').hidden = false;
  setTimeout(() => P.pose(n >= 5 ? 'vence' : 'cai'), 950); setTimeout(() => { $('#sinal').hidden = true; boletim(n); }, 1900);
}
let rolo = 0;
function boletim(n) {
  const g = guarda.le(), antes = g.recorde || 0, total = e.mortos, novo = total > antes; guarda.poe({ recorde: Math.max(antes, total), vezes: (g.vezes || 0) + 1 }); const [, cara, frase] = DALVA.find(d => n < d[0]);
  $('#fim .dalva').src = arte('r_' + cara); $('#frase').textContent = frase; $('#nota').textContent = n.toFixed(1).replace('.', ',').replace(',0', n === 10 ? '' : ',0'); $('#nota').parentElement.dataset.passou = n >= 7 ? 'sim' : 'nao'; $('#situacao').textContent = n >= 7 ? 'Aprovação' : n >= 5 ? 'Recuperação' : 'Reprovação';
  $('#recorde').textContent = (n < 7 ? `Para passar de ano: ${PASSA}. ` : '') + (!antes ? 'Seu primeiro recorde.' : novo ? `Recorde novo! O antigo era ${num(antes)}.` : `Seu recorde: ${num(antes)}.`); const v = $('#versus'); v.hidden = !META; if (META) { v.textContent = total > META ? `Você passou! Eram ${num(META)}.` : total === META ? `Empate em ${num(META)}. Desempata?` : `${META - total === 1 ? 'Faltou' : 'Faltaram'} ${zumbis(META - total)}.`; v.dataset.ok = total > META ? 'sim' : 'nao'; }
  const venceu = META && total > META; $('#desafia').textContent = venceu ? 'Devolver o desafio' : 'Desafiar alguém'; $('#desafia').hidden = !total; $('.conta span').textContent = (total === 1 ? 'zumbi' : 'zumbis') + ' em 60 segundos'; $('#fim').classList.toggle('revanche', META ? !venceu : n < 7);   // quem perdeu quer jogar de novo antes de tudo; e com zero não há o que desafiar
  const t = $('#total'), t0 = performance.now(), dur = P.V.calma ? 1 : 1100; $('#fim').classList.remove('pronto'); muda('fim'); $('#fim').scrollTop = 0; clearInterval(rolo); if (!DEDO) $('#denovo').focus({ preventScroll: true }); let u = 0;
  rolo = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / dur), x = Math.round(total * (1 - (1 - k) ** 3)); t.textContent = num(x); if (x !== u) { u = x; S.toca('commit', .2, .8 + k * .6); } if (k >= 1) { clearInterval(rolo); $('#fim').classList.add('pronto'); S.toca('carimbo', .9); if (n >= 7 || novo) setTimeout(() => S.toca('passou', .8), 220); if (!PREVIA || DEDO) setTimeout(() => { if (modo === 'fim') S.fala('continua', 1.2); }, 9000); } }, 33);
}

// ================================================================ recado para o próximo
const leva = $('#leva'); let recado = null;
async function manda(texto, url, tipo) {
  recado = { texto, url }; fez(tipo); if (!PREVIA && navigator.share) { try { await navigator.share({ title: 'Bug Shot', text: texto, url }); return; } catch (x) { if (x?.name === 'AbortError') return; } }
  $('#leva h2').textContent = tipo === 'desafiou' ? 'Desafiar alguém' : 'Mandar pro PC'; $('#recado').textContent = `${texto} ${url}`; $('#zap').href = 'https://wa.me/?text=' + encodeURIComponent(`${texto} ${url}`); $('#copia').textContent = 'Copiar'; $('#so-previa').hidden = !PREVIA; leva.showModal();
}
$('#desafia').addEventListener('click', () => manda(META && e.mortos > META ? `Passei a sua marca de ${num(META)}: derrubei ${zumbis(e.mortos)} em 60 segundos. Sua vez:` : `Derrubei ${zumbis(e.mortos)} em 60 segundos. Duvido você passar. Joga no celular, sem instalar nada:`, `${AQUI}?n=${Math.min(TETO, e.mortos)}`, 'desafiou'));
$('#pc').addEventListener('click', ev => { if (!DEDO && !PREVIA) return; ev.preventDefault(); manda('Bug Shot, jogo de tiro grátis para Windows. Abra no computador:', JOGO + '?de=desafio#baixar', 'mandar'); });
$('#copia').addEventListener('click', async ev => { const t = `${recado.texto} ${recado.url}`; let foi = true; try { await navigator.clipboard.writeText(t); } catch { const a = Object.assign(document.createElement('textarea'), { value: t, readOnly: true }); a.style.cssText = 'position:fixed;opacity:0'; leva.append(a); a.select(); try { foi = document.execCommand('copy'); } catch { foi = false; } a.remove(); } ev.target.textContent = foi ? 'Copiado!' : 'Segure o texto para copiar'; });
$('#fecha').addEventListener('click', () => leva.close()); leva.addEventListener('click', ev => { if (ev.target === leva) leva.close(); });

/* A conta de visitas é a mesma do site, com as mesmas lembranças no aparelho: quem entra pelas duas páginas vale um. Sem nome, sem cookie. */
const CASA = PREVIA || BUSCA.get('de') === 'teste' || navigator.webdriver ? '' : document.documentElement.dataset.servidor || '', hoje = () => new Date(Date.now() - 3 * 36e5).toISOString().slice(0, 10);
const lembra = { le(k) { try { return localStorage.getItem(k); } catch { return null; } }, poe(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true; } catch { return false; } } };
const posta = (url, corpo, mais) => fetch(url, { method: 'POST', credentials: 'omit', body: JSON.stringify(corpo), ...mais });
/** keepalive deixa o aviso terminar depois que a página fecha. Se nem saiu do aparelho, vai de novo do jeito simples. */
const fala = (rota, corpo) => posta(CASA + rota, corpo, { keepalive: true }).catch(() => posta(CASA + rota, corpo)).then(r => { if (!r.ok) throw new Error(rota); });
function veioDe(q = BUSCA.get('de')) {
  const a = navigator.userAgent; if (q) return q.toLowerCase().slice(0, 12); if (META) return 'desafio'; if (/Instagram/i.test(a)) return 'instagram'; if (/BytedanceWebview|musical_ly|TikTok/i.test(a)) return 'tiktok'; if (/FBAN|FBAV/.test(a)) return 'facebook';
  let h = ''; try { h = new URL(document.referrer).hostname; } catch { /* sem endereço de origem */ } if (!h || h === location.hostname) return 'direto';
  return [[/youtu\.?be|youtube/, 'youtube'], [/instagram/, 'instagram'], [/tiktok/, 'tiktok'], [/google|bing|duckduckgo|yahoo|ecosia/, 'busca'], [/whatsapp/, 'whatsapp'], [/discord/, 'discord'], [/twitch/, 'twitch'], [/facebook/, 'facebook'], [/^t\.co$|twitter|^x\.com$/, 'x']].find(([r]) => r.test(h))?.[1] || 'outro';
}
function visita() { const antes = lembra.le('visita'), dia = hoje(); if (!CASA || antes === dia || !lembra.poe('visita', dia)) return; fala('/oi', { novo: !antes, de: veioDe(), ap: DEDO ? 'cel' : 'pc' }).catch(() => lembra.poe('visita', antes)); }
/** O que a pessoa fez aqui, uma vez por dia. */
const fiz = () => { let l = {}; try { l = JSON.parse(lembra.le('fiz')) || {}; } catch { /* começa de novo */ } return l.dia === hoje() ? l : { dia: hoje(), o: [] }; };
function fez(o) { if (!CASA) return; const l = fiz(); if (l.o.includes(o)) return; l.o.push(o); if (lembra.poe('fiz', JSON.stringify(l))) fala('/fez', { o }).catch(() => { const d = fiz(); lembra.poe('fiz', JSON.stringify({ ...d, o: d.o.filter(x => x !== o) })); }); }   // se não chegou, desmarca: a próxima vez tenta de novo

/** No endereço de teste (?de=teste) nada conta: ele só mostra na tela se este aparelho consegue avisar o servidor. */
async function testa() {
  const url = document.documentElement.dataset.servidor + '/fez', tenta = mais => posta(url, { o: 'teste' }, mais).then(r => r.status || 'mudo', () => 0), p = document.createElement('p');
  p.id = 'teste'; p.textContent = 'Testando o contador…'; document.body.append(p);
  const [vivo, simples, cego] = await Promise.all([tenta({ keepalive: true }), tenta(), tenta({ mode: 'no-cors' })]); lembra.poe('teste', 'sim'); const guardou = lembra.le('teste') === 'sim'; lembra.poe('teste', null);
  p.textContent = ['Teste do contador', `Fala com o servidor: ${vivo === 400 ? 'sim' : simples === 400 ? 'só do jeito simples' : cego ? 'recusado' : 'não'}`, `Guarda lembrança: ${guardou ? 'sim' : 'não'}`, `Visita de hoje: ${lembra.le('visita') === hoje() ? 'já marcada' : 'ainda não'}`, `Partida de hoje: ${fiz().o.includes('jogou') ? 'já marcada' : 'ainda não'}`, `Conta como: ${DEDO ? 'celular' : 'PC'}, ${veioDe('')}`].join('\n');
}

// ================================================================ botões
function somLiga(on) { som = on; guarda.poe({ som }); S.volume(on); if (on && modo === 'pausa') S.musica(); $('#som').setAttribute('aria-pressed', on); $('#som').textContent = on ? 'Som ligado' : 'Som desligado'; }
async function escolheQuem(n) { quem = n; guarda.poe({ quem }); $$('#quem button').forEach(b => { const on = b.dataset.quem === n; b.setAttribute('aria-pressed', on); b.querySelector('img').src = arte(`r_${b.dataset.quem}_${on ? b.dataset.feliz : 'neutro'}`); }); await P.veste(n); }
$$('#quem button').forEach(b => b.addEventListener('click', () => escolheQuem(b.dataset.quem).catch(() => {}))); $('#joga').addEventListener('click', () => { if (modo === 'abre') comeca(); }); $('#denovo').addEventListener('click', () => { if (modo === 'fim') comeca(); }); $('#continua').addEventListener('click', volta); $('#larga').addEventListener('click', () => { if (modo === 'pausa') sai(); }); $('#para').addEventListener('click', pausa); $('#som').addEventListener('click', () => { if (!som) S.liga(); somLiga(!som); });

// ================================================================ quadro a quadro
function roda(t) {
  requestAnimationFrame(roda); if (t - ant < 9.5) return; const dt = lim((t - ant) / 1000, 0, .05); if (t - ant < 250) { ritmo += (t - ant - ritmo) * .02; if (ritmo > 30 && !P.V.leve) { P.V.leve = true; mede(); } } ant = t; if (document.hidden || modo === 'carrega') return;
  if (modo === 'abre') { sobra += dt; while (sobra >= PASSO) { sobra -= PASSO; passo(e, PASSO, robo(e, 1, bot)); if (e.mesa) escolhe(e, Math.floor(Math.random() * e.mesa.length)); if (e.tempo < 14) { e.tempo = 30; e.etapa = 2; } } }
  else if (modo === 'joga' && !e.mesa && !P.parado()) { if (giro) gira(dt); sobra += dt; while (sobra >= PASSO && !e.mesa && !e.fim) { sobra -= PASSO; passo(e, PASSO, mira); } if (mira.atira && !$('#dica').hidden) { firme += dt; if (firme > .7) $('#dica').hidden = true; } }
  if (modo === 'pausa' && !refaz) return; refaz = false; P.avisos(e, quando); if (e.fim) P.desliga(e); P.desenha(e, modo === 'mesa' ? dt * .25 : modo === 'pausa' ? 0 : dt, { atrai: modo === 'abre', dedo: DEDO && !mouse, mouse, ponto }); if (m) ctxTela.drawImage(fina, 0, 0, tela.width, tela.height); if (modo === 'joga' || modo === 'mesa') conta();
}
async function abre() {
  const mv = lembra.le('movimento'); P.V.calma = mv ? mv === 'nao' : matchMedia('(prefers-reduced-motion: reduce)').matches;   /* o mesmo pedido de "sem clarões" do site */ document.body.dataset.modo = 'carrega'; if (META) { $('#abre h1').textContent = `Derrubaram ${zumbis(META)} em 60 segundos. Você passa?`; $('#joga').textContent = 'Aceitar'; $('#metas').classList.add('tem'); }
  $('#dica').textContent = DEDO ? 'Segure o dedo onde quer atirar' : 'Segure o botão do mouse para atirar'; $('#como').textContent = DEDO ? 'Segure o dedo na direção dos zumbis. Não solte.' : 'Segure o botão do mouse na direção dos zumbis.'; $('#pc').textContent = DEDO ? 'Mandar pro PC' : 'Baixar grátis'; $('#pc').href = JOGO + (DEDO ? '' : '#baixar'); $('#casa').href = JOGO;
  try { await Promise.all([P.carrega(), escolheQuem(quem), document.fonts?.load('20px "Jersey 10"').catch(() => {})]); } catch (x) { $('#carregando p').textContent = x?.message === 'desenhos' ? 'Este navegador bloqueou os desenhos. Abra no Chrome, no Edge ou no Safari.' : 'A internet caiu no meio. Recarregue a página.'; $('#carregando span').hidden = true; return; }
  somLiga(som); mede(); P.esquenta(); let deitado = innerWidth > innerHeight; addEventListener('resize', () => { mede(); refaz = true; if (deitado !== innerWidth > innerHeight) { deitado = !deitado; pausa(); } }); $('#carregando').hidden = true; vitrine(); S.adianta(); requestAnimationFrame(t => { ant = t; roda(t); }); visita(); if (BUSCA.get('de') === 'teste' && document.documentElement.dataset.servidor) testa();
}
window.PROVA = { get e() { return e; }, get modo() { return modo; }, mira, comeca, P, S, nota, SEGUNDOS, boletim, set(o) { Object.assign(e, o); }, liga(f) { P.V.calma = !f; } };
abre();

return {  };
})();
})();
