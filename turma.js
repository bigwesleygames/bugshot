/* O placar e o mural. Conversa com dois lugares: o GitHub, que diz quantos baixaram, e o servidor do jogo, que conta as visitas e guarda os recados.
   Se um deles não responder, a página continua inteira. */
(() => {
  'use strict';
  const { servidor: CASA, piso, nossos } = document.currentScript.dataset, GITHUB = 'https://api.github.com/repos/bigwesleygames/bugshot/releases?per_page=100';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], cria = (t, o = {}, ...f) => { const e = Object.assign(document.createElement(t), o); e.append(...f); return e; };
  const guarda = { le(k) { try { return localStorage.getItem(k); } catch { return null; } }, poe(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } }, tira(k) { try { localStorage.removeItem(k); } catch { /* sem memória */ } } };
  const aba = { le(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } }, poe(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* sem memória */ } } };   // some quando a aba fecha: num computador de escola, o próximo não vê nada
  const hoje = () => new Date(Date.now() - 3 * 36e5).toISOString().slice(0, 10), num = n => n.toLocaleString('pt-BR'), PARADO = /[?&](cena|p)=/.test(location.search);
  const festa = e => dispatchEvent(new CustomEvent('festa', { detail: e }));

  // ================================================================ placar
  function rolo(el, n, vazio) {
    const t = num(n); while (el.children.length < t.length) el.prepend(cria('i')); while (el.children.length > t.length) el.firstChild.remove();
    el.setAttribute('role', 'img'); el.setAttribute('aria-label', t);
    [...t].forEach((d, i) => { const c = el.children[i], algarismo = d >= '0' && d <= '9'; c.className = algarismo ? '' : 'ponto'; if (!algarismo) { c.textContent = d; return; } if (!c.querySelector('span')) c.replaceChildren(cria('span', { textContent: ' \n0\n1\n2\n3\n4\n5\n6\n7\n8\n9' })); c.firstChild.getBoundingClientRect(); c.style.setProperty('--d', vazio ? 0 : +d + 1); });
  }
  const placar = { n: +piso || 0, meu: guarda.le('baixei'), visto: PARADO, visitas: null, hora: 0 };   // meu: quanto o placar marcava quando esta pessoa baixou
  function mostra() {
    const n = placar.n; if (!n) return; $('#numeros').hidden = false; $('#t-baixados').textContent = n === 1 ? 'download.' : 'downloads.'; rolo($('#n-baixados'), n, !placar.visto);
    $('#falta-um').textContent = placar.meu === null ? 'Falta o seu.' : n > +placar.meu ? 'Um deles é o seu.' : 'O seu entra na conta já, já.';
    $('#visitas').hidden = !(placar.visitas > n); if (placar.visitas) { $('#n-visitas').textContent = num(placar.visitas); $('#t-visitas').textContent = placar.visitas === 1 ? 'visita no site' : 'visitas no site'; }
  }
  async function conta() {
    placar.hora = Date.now(); const r = await fetch(GITHUB); if (!r.ok) return; let n = -nossos; for (const v of await r.json()) for (const a of v.assets) if (a.name.endsWith('.zip')) n += a.download_count;   // nossos: as vezes em que nós mesmos pedimos o arquivo para testar
    const subiu = n > placar.n; if (subiu) placar.n = n; if (+placar.meu > placar.n) guarda.poe('baixei', placar.meu = placar.n - 1); mostra(); return subiu;   // a conta já foi corrigida para baixo uma vez: quem tinha baixado continua dentro dela
  }
  new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); setTimeout(() => { placar.visto = true; mostra(); }, 350); } }, { threshold: .6 }).observe($('#numeros'));
  mostra(); conta().catch(() => {});
  $$('[data-baixa]').forEach(b => b.addEventListener('click', () => {
    if (placar.meu !== null) return; placar.meu = placar.n; placar.visto = true; guarda.poe('baixei', placar.n); mostra(); setTimeout(() => festa($('#n-baixados')), 700);
    for (const s of [45, 180, 600]) setTimeout(() => { if (!document.hidden) conta().then(subiu => { if (subiu) festa($('#n-baixados')); }, () => {}); }, s * 1000);   // o GitHub leva uns minutos para somar: o número sobe na frente da pessoa
  }));

  // ================================================================ visitas
  const fala = async (rota, corpo, vivo = true) => { const r = await fetch(CASA + rota, { credentials: 'omit', signal: AbortSignal.timeout?.(15e3), ...(corpo && { method: 'POST', body: JSON.stringify(corpo), keepalive: vivo }) }), j = await r.json(); if (!r.ok) throw Object.assign(new Error(j.erro || ''), { dele: !!j.erro }); return j; };
  /** Visita e botão: se o aviso nem saiu do aparelho, vai de novo do jeito simples. Recado não usa isto: não pode chegar dobrado. */
  const avisa = (rota, corpo) => fala(rota, corpo).catch(x => { if (x instanceof TypeError) return fala(rota, corpo, false); throw x; });
  const veioDe = () => {
    const q = new URLSearchParams(location.search).get('de'), a = navigator.userAgent; if (q) return q.toLowerCase().slice(0, 12); if (/Instagram/i.test(a)) return 'instagram'; if (/BytedanceWebview|musical_ly|TikTok/i.test(a)) return 'tiktok'; if (/FBAN|FBAV/.test(a)) return 'facebook';
    let h = ''; try { h = new URL(document.referrer).hostname; } catch { /* sem endereço de origem */ } if (!h || h === location.hostname) return 'direto';
    return [[/youtu\.?be|youtube/, 'youtube'], [/instagram/, 'instagram'], [/tiktok/, 'tiktok'], [/itch\.io/, 'itch'], [/google|bing|duckduckgo|yahoo|ecosia/, 'busca'], [/github/, 'github'], [/whatsapp/, 'whatsapp'], [/discord/, 'discord'], [/twitch/, 'twitch'], [/steam/, 'steam'], [/reddit/, 'reddit'], [/tabnews/, 'tabnews'], [/facebook/, 'facebook'], [/^t\.co$|twitter|^x\.com$/, 'x']].find(([r]) => r.test(h))?.[1] || 'outro';
  };
  /** Um aparelho vale uma visita. Ele mesmo lembra o dia em que foi contado, então F5 não soma nada. */
  async function visita() {
    if (document.prerendering) await new Promise(ok => document.addEventListener('prerenderingchange', ok, { once: true }));
    const antes = guarda.le('visita'), dia = hoje(), de = veioDe(); let r;
    if (antes === dia || de === 'teste' || navigator.webdriver || !guarda.poe('visita', dia)) r = await fala('/numeros');
    else try { r = await avisa('/oi', { novo: !antes, de, ap: matchMedia('(pointer: coarse)').matches ? 'cel' : 'pc' }); } catch (e) { if (antes) guarda.poe('visita', antes); else guarda.tira('visita'); throw e; }
    placar.visitas = r.visitas; if (r.baixados > placar.n) placar.n = r.baixados; mostra();
  }
  /** O que a pessoa fez aqui, uma vez por dia: chegou no botão, baixou, viu o trailer... */
  const fiz = () => { let l = {}; try { l = JSON.parse(guarda.le('fiz')) || {}; } catch { /* começa de novo */ } return l.dia === hoje() ? l : { dia: hoje(), o: [] }; };
  function fez(o) { if (!CASA || veioDe() === 'teste' || navigator.webdriver) return; const l = fiz(); if (l.o.includes(o)) return; l.o.push(o); if (guarda.poe('fiz', JSON.stringify(l))) avisa('/fez', { o }).catch(() => { const d = fiz(); guarda.poe('fiz', JSON.stringify({ ...d, o: d.o.filter(x => x !== o) })); }); }   // se não chegou, desmarca: a próxima vez tenta de novo
  if (!CASA) return;
  visita().catch(() => {});
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - placar.hora > 9e4) { conta().catch(() => {}); visita().catch(() => {}); } });
  for (const [s, o] of [['[data-baixa]', 'baixar'], ['[data-manda]', 'mandar'], ['[data-trailer]', 'trailer'], ['#livepix', 'apoiar']]) $$(s).forEach(b => b.addEventListener('click', () => fez(o)));
  if (!PARADO) { const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { o.unobserve(e.target); fez(e.target.id === 'fim' ? 'fim' : 'chegou'); } }), { threshold: .15 }); o.observe($('#baixar')); o.observe($('#fim')); }

  // ================================================================ mural
  const NOTA = { louvor: ['Nota dez', 'nico_feliz'], passou: ['Passou', 'mika_confiante'], recupera: ['Recuperação', 'dalva_neutro'], bug: ['Deu problema', 'davi_susto'] }, COR = ['#fff8e6', '#e3f3c4', '#d8e8fb', '#ffe0e4', '#fff0b8'], PINO = ['#e0301e', '#1fa892', '#e0a800', '#3b5bd6'];
  const quadro = $('#pregados'), folha = $('#escreve'), diz = $('#diz'), mais = $('#mais-recados'); let lista = [], leu = false, meus = aba.le('recados') || [], quantos = 9, comecou = 0;
  // papéis do mundo do jogo, e dizem que são: enchem o quadro enquanto há poucos recados, e saem quando ele enche
  const AVISOS = [['Aviso da coordenação', 'Se o seu trabalho sair do monitor, não dê comida. Chame a professora Dalva.'], ['Achados e perdidos', 'Um ponto e vírgula. Sumiu na linha 1 e nunca mais voltou.'], ['Oficina do Seu Nelson', 'Conserto impressora que morde. Traga amarrada.']];
  const data = d => { const [a, m, x] = d.split('-').map(Number); return `${x} de ${['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'][m - 1]}${a === +hoje().slice(0, 4) ? '' : ' de ' + a}`; };
  const papel = (i, ...f) => { const e = cria('li', { className: 'bilhete novo' }, ...f); e.addEventListener('animationend', x => { if (x.target === e) e.classList.remove('novo'); }); e.style.cssText = `--i:${i};--r:${[-1.1, .8, -.5, 1.2, -.8, .4][i % 6]}deg;--cor:${COR[i * 2 % COR.length]};--pino:${PINO[i * 3 % PINO.length]}`; return e; };
  function bilhete(r, i) {
    const [nota, cara] = NOTA[r.cara] || [], e = papel(i, cria('p', { textContent: r.texto }));
    if (nota) e.append(cria('span', { className: 'carimbo ' + r.cara, textContent: nota }));
    e.append(cria('div', { className: 'de' }, ...(cara ? [cria('span', { className: 'cara' }, cria('img', { src: `img/r_${cara}.webp`, alt: '', loading: 'lazy' }))] : []), cria('span', { textContent: r.nome || 'Sem nome' }, cria('small', { textContent: data(r.quando) }))));
    if (r.resposta) e.append(cria('p', { className: 'volta' }, cria('b', { textContent: 'BigWesley respondeu' }), r.resposta));
    if (r.meu) { e.classList.add('meu'); e.append(cria('p', { className: 'espera', textContent: 'Só você está vendo. Ele aparece para todos depois de lido.' })); }
    return e;
  }
  const nos = new Map(), um = (chave, faz) => { if (!nos.has(chave)) nos.set(chave, faz()); return nos.get(chave); };   // papel já pregado continua o mesmo: só o que chega agora entra no quadro
  function prega() {
    meus = meus.filter(m => !lista.some(r => r.id === m.id));   // já foi lido e está à mostra para todos
    const l = [...meus.map(m => ({ ...m, meu: true })), ...lista], papeis = l.slice(0, quantos).map((r, i) => um([r.id, !!r.meu, r.resposta || ''].join('|'), () => bilhete(r, i))), cartaz = (t, x, i, ...f) => um(t, () => { const e = papel(l.length + i, cria('h3', { textContent: t }), cria('p', { textContent: x }), ...f); e.classList.add('cartaz'); return e; });
    if (leu && !l.length) papeis.push(cartaz('Mural novinho', 'Ainda não tem recado de ninguém. O primeiro pode ser o seu.', 0));
    if (l.length < 6) papeis.push(...AVISOS.slice(0, 6 - l.length).map(([t, x], i) => cartaz(t, x, i + 1, cria('small', { textContent: 'Papel do jogo, não é recado' }))));
    let vez = 0; papeis.forEach((e, i) => { if (!e.isConnected) e.style.setProperty('--i', vez++); if (quadro.children[i] !== e) quadro.insertBefore(e, quadro.children[i] || null); }); while (quadro.children.length > papeis.length) quadro.children[papeis.length].remove(); mais.hidden = l.length <= quantos;
  }
  const le = async () => { lista = (await fala('/recados')).recados; leu = true; prega(); };
  prega(); new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); le().catch(() => {}); } }, { rootMargin: '900px' }).observe($('#mural'));
  mais.addEventListener('click', () => { quantos += 12; prega(); });
  folha.addEventListener('focusin', () => { comecou ||= Date.now(); });
  { const r = aba.le('rascunho'); if (r) { folha.texto.value = r.texto; folha.nome.value = r.nome; folha.cara.value = r.cara; } }   // F5 no meio não perde o que a pessoa escrevia
  folha.addEventListener('input', () => aba.poe('rascunho', { texto: folha.texto.value, nome: folha.nome.value, cara: folha.cara.value }));
  folha.addEventListener('submit', async e => {
    e.preventDefault(); const f = new FormData(folha), publico = e.submitter?.value !== 'dono', r = { texto: f.get('texto').trim(), nome: f.get('nome').trim(), cara: f.get('cara') || '', publico }, botoes = $$('#escreve button');
    diz.className = 'diz'; if (r.texto.length < 3) { diz.textContent = r.texto ? 'Escreva um pouquinho mais.' : 'Escreva um recado primeiro.'; folha.texto.focus(); return; }
    botoes.forEach(b => { b.disabled = true; }); diz.textContent = 'Mandando...';
    try {
      comecou ||= Date.now(); const falta = 2700 - (Date.now() - comecou); if (falta > 0) await new Promise(ok => setTimeout(ok, falta));   // o servidor recusa quem é rápido demais, que costuma ser robô. Gente só espera um tiquinho
      const feito = await fala('/recado', { ...r, vazio: f.get('vazio'), demorou: Date.now() - comecou }); folha.reset(); aba.poe('rascunho', null); comecou = 0; diz.classList.add('bom'); diz.textContent = publico ? 'Recado entregue! Olha ele ali no mural.' : 'Recado entregue! Só quem fez o jogo vai ler.';
      if (publico) { meus = [{ ...r, ...feito, quando: hoje() }, ...meus].slice(0, 5); aba.poe('recados', meus); prega(); festa(quadro.children[0]); }
    } catch (x) { diz.className = 'diz'; diz.textContent = x.dele ? x.message : 'O mural não respondeu. Seu texto continua aqui: tente de novo daqui a pouco.'; }
    botoes.forEach(b => { b.disabled = false; });
  });
})();
