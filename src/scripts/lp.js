// Movimento da LP.
// - scroll-craft (src/vendor) cuida do trilho lateral, das entradas, do parallax e do ímã do botão.
// - A abertura e o filme da folha seguem a receita do cinematic-scroll: um valor de scroll
//   suavizado por quadro, com o tempo parado onde há texto para ler e rápido entre as cenas.
import '../vendor/scroll-craft/scrollcraft.js';

const raiz = document.documentElement;
const mov = raiz.classList.contains('mov');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = (x) => ((x = lim(x)), x * x * (3 - 2 * x));
const trecho = (x, a, b) => suave((x - a) / (b - a));
const mix = (a, b, t) => a + (b - a) * t;

/* ------------------------------------------------ simulador da abertura -- */
// Cada nota é a soma de cinco níveis válidos do ENEM (múltiplos de 40).
const niveis = {
  600: [120, 120, 80, 160, 120], 680: [120, 160, 80, 160, 160], 720: [120, 160, 120, 160, 160],
  760: [160, 160, 120, 160, 160], 800: [160, 200, 120, 160, 160], 840: [160, 200, 120, 160, 200],
  880: [160, 200, 160, 160, 200], 920: [200, 200, 160, 160, 200],
};
const selNota = $('#nota'), selMeta = $('#meta');

function simular() {
  const nota = +selNota.value, meta = +selMeta.value, falta = meta - nota;
  $('#delta').textContent = falta > 0 ? `Faltam ${falta} pontos.` : 'Você já chegou lá. Que tal uma meta maior?';
  $('#painel-nota').textContent = nota;
  $$('#painel-barras li').forEach((li, i) => {
    li.style.setProperty('--v', niveis[nota][i] / 200);
    $('b', li).textContent = niveis[nota][i];
  });
  // Linhas retas: uma curva sugeriria notas que nunca existiram.
  const notas = [-200, -160, -180, -120, -80, 0].map((d) => nota + d);
  const y = (n) => 178 - ((n - (nota - 240)) / (Math.max(1000, meta) - nota + 240)) * 160;
  const pts = notas.map((n, i) => [12 + i * 106, y(n)]);
  const linha = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1].toFixed(1)}`).join('');
  $('#g-linha').setAttribute('d', linha);
  $('#g-area').setAttribute('d', `${linha}L542 190L12 190Z`);
  $('#g-pontos').innerHTML = pts.map((p, i) => `<circle style="--i:${i}" cx="${p[0]}" cy="${p[1].toFixed(1)}" r="5"/>`).join('');
  const ym = y(meta);
  $('#g-meta').setAttribute('y1', ym); $('#g-meta').setAttribute('y2', ym);
  $('#g-meta-t').setAttribute('y', ym - 8);
  $('#g-meta-t').textContent = `Meta ${meta}`;
}
selNota.addEventListener('change', simular);
selMeta.addEventListener('change', simular);
simular();

/* --------------------------------------------------- exercício da C4 ----- */
const botoes = $$('.conectivo__opcoes button');
botoes.forEach((b) => b.addEventListener('click', () => {
  const certo = b.dataset.certo === 'sim';
  botoes.forEach((o) => { o.className = ''; o.setAttribute('aria-pressed', String(o === b)); });
  b.className = certo ? 'certo' : 'quase';
  $('#lacuna').textContent = b.textContent;
  $('#lacuna').className = certo ? 'certo' : 'quase';
  $('#retorno').innerHTML = `<b>${certo ? 'Conseguiu.' : 'Ainda não.'}</b> ${b.dataset.r}`;
}));

/* ------------------------------------------------------------- filme ----- */
const hero = $('[data-hero]'), filme = $('[data-filme]');
const legendas = $$('.legenda'), mesa = $('.mesa'), escala = $('.mesa__escala');
const ator = Object.fromEntries($$('[data-ator]').map((el) => [el.dataset.ator, el]));
const campo = $('[data-digita]'), frase = campo.dataset.digita;
campo.textContent = frase;
const CENAS = legendas.length;

// Uma pose por cena: [x, y, escala, rotação, opacidade], em px a partir do centro da mesa.
let poses, m = {};
function montarPoses() {
  const f = ator.folha, cel = innerWidth < 860, fora = 0;
  // Na cena do comentário a folha cabe inteira na mesa (não invade o menu) e o
  // comentário entra logo abaixo do fim do texto, sem cobrir nenhuma linha.
  const fim = $('.folha__limpa p:last-of-type', f), balao = ator.comentario.offsetHeight;
  const alto = escala.offsetHeight, vao = 18, fimTexto = fim.offsetTop + fim.offsetHeight;
  const z = Math.min(1, (alto - balao - vao) / fimTexto);
  const folhaY = (f.offsetHeight * z - alto) / 2;
  const balaoY = fimTexto * z + vao + balao / 2 - alto / 2;
  poses = {
    folha: [
      [0, 0, 0.94, -5, 1], [0, 0, 1, 0, 1], [0, cel ? -90 : 0, cel ? 0.6 : 0.62, 0, 1],
      // Atrás de um cartão, a folha some para não disputar a leitura.
      [cel ? -30 : -110, cel ? -30 : -20, 0.84, -9, 0],
      [0, folhaY, z, 0, 1],
      [cel ? 20 : 90, -20, 0.86, 8, 0], [cel ? -20 : -70, 10, 0.86, -7, 0],
    ],
    mira: [[0, 0, 1, 0, 1], [0, 0, 1.12, 0, 0], ...Array(5).fill([0, 0, 1.12, 0, 0])],
    avalA: [[-420, 0, 1, -12, fora], [-420, 0, 1, -12, fora], [cel ? -88 : -244, cel ? 115 : -90, 1, -4, 1], [0, 0, 0.8, 0, 0], ...Array(3).fill([0, 0, 0.8, 0, 0])],
    avalB: [[420, 0, 1, 12, fora], [420, 0, 1, 12, fora], [cel ? 88 : 244, cel ? 115 : 120, 1, 4, 1], [0, 0, 0.8, 0, 0], ...Array(3).fill([0, 0, 0.8, 0, 0])],
    placar: [...Array(3).fill([cel ? 0 : 60, 60, 0.86, 0, 0]), [cel ? 0 : 60, 0, 1, 0, 1], [cel ? 0 : 60, -90, 0.94, 3, 0], ...Array(2).fill([0, -90, 0.94, 3, 0])],
    comentario: [...Array(4).fill([cel ? 0 : 30, 190, 0.94, 0, 0]), [cel ? 0 : 30, balaoY, 1, 0, 1], [0, 20, 0.94, 0, 0], [0, 20, 0.94, 0, 0]],
    exercicio: [...Array(5).fill([0, 110, 0.94, 0, 0]), [cel ? 0 : -20, 0, 1, 0, 1], [0, -90, 0.94, 0, 0]],
    compara: [...Array(6).fill([0, 110, 0.94, 0, 0]), [cel ? 0 : 20, 0, 1, 0, 1]],
  };
}

function medir() {
  const h = innerHeight;
  const r = (el) => el.getBoundingClientRect().top + scrollY;
  m = { h, hero: r(hero), heroV: hero.offsetHeight - h, filme: r(filme), filmeV: filme.offsetHeight - h };
  const e = Math.min(mesa.clientWidth / escala.offsetWidth, mesa.clientHeight / escala.offsetHeight, 1.12);
  escala.style.setProperty('--e', e.toFixed(3));
  montarPoses();
}

const heroPartes = { texto: $('.hero__texto'), raposa: $('.hero__raposa'), painel: $('.painel') };
function desenharHero(p) {
  const { texto, raposa, painel } = heroPartes;
  const sobe = trecho(p, 0, 0.72), some = trecho(p, 0.08, 0.42);
  texto.style.transform = `translate3d(0,${(-m.h * 0.2 * sobe).toFixed(1)}px,0)`;
  texto.style.opacity = 1 - some;
  texto.style.visibility = some > 0.99 ? 'hidden' : '';
  // O painel começa deitado, abaixo da frase, e termina de frente, no centro.
  const destino = (m.h - painel.offsetHeight) / 2 + 34;
  painel.style.transform = `translate3d(-50%,${mix(0, destino - painel.offsetTop, sobe).toFixed(1)}px,0) rotateX(${mix(22, 0, sobe).toFixed(2)}deg) scale(${mix(0.93, 1, sobe).toFixed(4)})`;
  // A raposa anda mais devagar que o painel e acaba espiando por trás dele.
  // Nunca sobe até o menu: em telas baixas ela se esconde atrás do painel.
  const sobeRaposa = Math.max(mix(0, destino - painel.offsetTop, sobe) * 0.86, 92 - raposa.offsetTop);
  raposa.style.transform = `translate3d(0,${sobeRaposa.toFixed(1)}px,0)`;
  painel.style.setProperty('--traco', mix(0.35, 1, trecho(p, 0.1, 0.8)).toFixed(3));
}

let digitado = -1;
function desenharFilme(s) {
  const k = Math.min(CENAS - 1, Math.floor(s)), u = s - k;
  const e = k === 0 ? 1 : trecho(u, 0, 0.46);
  for (const nome in poses) {
    const a = poses[nome][Math.max(0, k - 1)], b = poses[nome][k], el = ator[nome];
    const v = a.map((x, i) => mix(x, b[i], e));
    el.style.transform = `translate(-50%,-50%) translate3d(${v[0].toFixed(1)}px,${v[1].toFixed(1)}px,0) rotate(${v[3].toFixed(2)}deg) scale(${v[2].toFixed(4)})`;
    el.style.opacity = v[4].toFixed(3);
    el.style.visibility = v[4] < 0.01 ? 'hidden' : 'visible';
  }
  legendas.forEach((el, i) => {
    const entra = i === 0 ? 1 : trecho(s, i + 0.12, i + 0.36);
    const sai = i === CENAS - 1 ? 0 : trecho(s, i + 0.94, i + 1.12);
    const o = entra * (1 - sai);
    el.style.opacity = o.toFixed(3);
    el.style.transform = `translate3d(0,${((1 - entra) * 28 - sai * 28).toFixed(1)}px,0)`;
    el.style.visibility = o < 0.01 ? 'hidden' : 'visible';
  });
  const est = filme.style;
  est.setProperty('--luz', trecho(s, 1.12, 1.72).toFixed(4));
  est.setProperty('--noite', (trecho(s, 1.9, 2.25) * (1 - trecho(s, 3.95, 4.3))).toFixed(3));
  est.setProperty('--enche', trecho(s, 3.25, 3.7).toFixed(3));
  est.setProperty('--marca', trecho(s, 4.4, 4.7).toFixed(3));
  est.setProperty('--ok', trecho(s, 5.8, 5.88).toFixed(3));
  est.setProperty('--ganho', trecho(s, 6.3, 6.62).toFixed(3));
  const n = Math.round(lim((s - 5.36) / 0.42) * frase.length);
  if (n !== digitado) { digitado = n; campo.textContent = frase.slice(0, n); }
}

if (mov) {
  let alvo = 0, y = scrollY, antes = 0, rodando = false;
  const quadro = (t) => {
    const dt = Math.min(64, t - antes || 16); antes = t;
    alvo = scrollY;
    // Saltos grandes (âncora, tecla End) não reproduzem o filme inteiro.
    if (Math.abs(alvo - y) > m.h * 2.5) y = alvo;
    y += (alvo - y) * (1 - Math.exp(-dt / 120));
    if (Math.abs(alvo - y) < 0.3) y = alvo;
    desenharHero(lim((y - m.hero) / m.heroV));
    desenharFilme(lim((y - m.filme) / m.filmeV) * (CENAS - 0.001));
    if (y !== alvo) requestAnimationFrame(quadro); else rodando = false;
  };
  const acordar = () => { if (!rodando) { rodando = true; antes = performance.now(); requestAnimationFrame(quadro); } };
  const refazer = () => { medir(); acordar(); };
  addEventListener('scroll', acordar, { passive: true });
  let largura = innerWidth, altura = innerHeight;
  addEventListener('resize', () => {
    // A barra do navegador no celular muda só a altura: ignore, senão a cena pula.
    if (innerWidth === largura && Math.abs(innerHeight - altura) < 120) return;
    largura = innerWidth; altura = innerHeight; refazer();
  });
  y = scrollY; refazer();
  document.fonts.ready.then(refazer);
  addEventListener('load', refazer);

  // Trilho lateral preso só em telas largas. No celular, o dedo já desliza a fita.
  if (matchMedia('(min-width: 861px) and (hover: hover)').matches) {
    const trilho = $('[data-trilho]');
    trilho.classList.add('preso');
    trilho.setAttribute('data-sc-act', 'pan');
    $('[data-fita]').setAttribute('data-sc-pan', '0');
    $('[data-fita]').removeAttribute('tabindex');
  }
}
window.ScrollCraft.mount(document);
