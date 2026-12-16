import { useLayoutEffect, useRef, type CSSProperties } from 'react';
import { Magnetic } from './ui';
import './orbit-hero.css';

/* Hero orbital, adaptado do "orbit-cards-hero" do 21st.dev: o retrato no meio
   de um anel 3D de painéis curvos que gira devagar. O texto é HTML normal e
   responsivo; o palco (1440x981, escalado) leva só a cena. */

const up = (delay: number) => ({
  'data-reveal': 'load',
  style: { '--d': `${delay}s` } as CSSProperties,
});

const PROOF = [
  { k: '1º lugar', v: 'regional no NASA Space Apps 2026' },
  { k: '960', v: 'produtos publicados no Mercado Livre' },
  { k: 'Único dev', v: 'da Linka Comunicações' },
  { k: 'R$ 1.500', v: 'site sob medida pela NexMint' },
];

const TILE = {
  monitores: '/umbraview/monitores.webp',
  equipe: '/umbraview/equipe-reuniao.webp',
  ranking: '/umbraview/ranking-classificacao.webp',
};

/** [ângulo, arco, y, altura, tipo, extra]. Mesmas posições do original. */
type Card = [ic: string, sigla: string, titulo: string, sub: string];
type Panel =
  | [number, number, number, number, 'card', Card]
  | [number, number, number, number, 'tile', keyof typeof TILE]
  | [number, number, number, number, 'glass' | 'drk'];

const P: Panel[] = [
  [-18.1, 33.5, -34.3, 84.2, 'card', ['ic-a', 'UV', 'UmbraView', '1º lugar regional · NASA']],
  [-4.9, 29.2, 102, 74.5, 'card', ['ic-d', 'MB', 'MintBoard', 'Gestão com IA · beta']],
  [47.3, 38.9, 43.6, 74.1, 'card', ['ic-e', 'ML', 'HubML', '960 produtos publicados']],
  [-41.5, 29.6, 86.4, 89.7, 'tile', 'monitores'],
  [44.3, 29, 157.6, 75.6, 'tile', 'equipe'],
  [-103.8, 24, -30, 92, 'card', ['ic-b', 'LK', 'Linka', 'Único dev do time']],
  [112.6, 20.8, -22, 90, 'drk'],
  [-105.2, 21, 90.9, 73, 'tile', 'ranking'],
  [-127.3, 16, 72.5, 78, 'glass'],
  [115.5, 25, 120, 70, 'card', ['ic-c', 'AI', 'Claude API', 'IA aplicada ao negócio']],
  [150, 22, -30, 92, 'card', ['ic-f', 'NX', 'NexMint', 'Sites a partir de R$ 1.500']],
  [178, 26, 70, 84, 'tile', 'monitores'],
  [-150, 22, -25, 100, 'glass'],
  [-175, 18, 150, 50, 'glass'],
];

/* Conteúdo fixo do próprio código (nada vem do usuário), então montar por
   string é seguro e evita centenas de nós React girando a 60 fps. */
function inner(p: Panel, W: string, H: number) {
  const box = `width:${W}px;height:${H}px`;
  if (p[4] === 'card') {
    const [ic, sigla, titulo, sub] = p[5];
    return `<div class="pn glass" style="${box}"><div class="ct"><i class="${ic}">${sigla}</i><b style="top:${H / 2 - 21}px">${titulo}</b><small style="top:${H / 2 + 4}px">${sub}</small></div></div>`;
  }
  if (p[4] === 'tile') return `<div class="pn tile" style="${box};background-image:url(${TILE[p[5]]})"></div>`;
  return `<div class="pn ${p[4]}" style="${box}"></div>`;
}

/* Recorte do palco: no desktop mostra a largura toda a partir de y=400 (os
   cartões sobem ao lado do texto); abaixo de 1024px, só a janela do retrato. */
const CROP_Y = 400;
const MOBILE = { x: 350, w: 760 };

export default function Hero() {
  const box = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      const desktop = window.innerWidth >= 1024;
      const s = desktop ? Math.min(w / 1440, 1.1) : w / MOBILE.w;
      const x = desktop ? (w - 1440 * s) / 2 : -MOBILE.x * s;
      el.style.setProperty('--oh-s', String(s));
      el.style.setProperty('--oh-x', `${x}px`);
      el.style.setProperty('--oh-y', `${-CROP_Y * s}px`);
      el.style.setProperty('--oh-h', `${(981 - CROP_Y) * s}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Anel de painéis: cada painel é fatiado em tiras verticais postas num
  // cilindro de raio R, por isso ele curva. O anel é inclinado (.orb).
  useLayoutEffect(() => {
    const el = box.current!;
    const spin = spinRef.current!;
    const still =
      /[?&]still/.test(location.search) || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) el.classList.add('oh-still');

    const R = 339;
    const MAXSTEP = 3.4;
    const SPEED = 360 / 46;
    const rad = Math.PI / 180;

    const path = document.createElement('div');
    path.className = 'path';
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-52px) rotateX(90deg)`;
    spin.parentNode!.insertBefore(path, spin);

    spin.innerHTML = '';
    const panels = P.map((p) => {
      const [phi, arc, y, H] = p;
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
      const content = inner(p, W.toFixed(1), H);
      let html = '';
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html += `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${content}</div></div>`;
      }
      const node = document.createElement('div');
      node.className = 'pnl';
      node.innerHTML = html;
      spin.appendChild(node);
      return { node, phi, back: null as boolean | null };
    });

    const place = (a: number) => {
      spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
      for (const p of panels) {
        const b = Math.cos((p.phi + a) * rad) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.node.classList.toggle('bk', b);
        }
      }
    };
    place(0);
    if (still) return () => path.remove();

    // Só gira enquanto o hero está na tela.
    let raf = 0;
    let angle = 0;
    let last = 0;
    const tick = (now: number) => {
      if (last) angle += ((now - last) / 1000) * SPEED;
      last = now;
      place(angle);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, []);

  return (
    // `overflow-x-clip`, não `hidden`: corta o halo sem criar scrollport.
    <header id="top" className="relative isolate overflow-x-clip">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_184_170/0.16),transparent)] blur-3xl"
      />

      <div className="mx-auto max-w-[1200px] px-5 pt-28 text-center md:px-10 lg:pt-32">
        <p
          {...up(0)}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 font-mono text-xs text-dim backdrop-blur"
        >
          <span aria-hidden className="relative inline-flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Miguel Ribas Berlese<span className="hidden sm:inline"> · full stack e co-fundador da NexMint Labs</span>
        </p>

        <h1 className="mx-auto max-w-[14ch] font-display text-[clamp(40px,7.4vw,88px)] font-medium leading-[0.95] tracking-[-0.045em] sm:max-w-none">
          <span className="sr-only">Miguel Ribas Berlese: </span>
          <span {...up(0.15)} className="block">
            Transformo problema
          </span>
          <span {...up(0.3)} className="block">
            <span className="text-gradient">em produto no ar.</span>
          </span>
        </h1>

        <p {...up(0.45)} className="mx-auto mt-6 max-w-[54ch] text-base leading-[1.6] text-dim md:text-[17px]">
          Sites, sistemas e IA aplicada, do escopo ao deploy. React, TypeScript, Node e Python, com teste antes do
          código.
        </p>

        {/* Duas portas: quem chegou precisando de um site e quem chegou contratando. */}
        <div {...up(0.6)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <a
              href="#nexmint"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-accent px-6 font-medium text-canvas shadow-[0_10px_30px_-12px_rgb(0_184_170/0.7)] transition-colors hover:bg-accent-hi"
            >
              Quero um site
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#projetos"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-line bg-surface/80 pl-2 pr-5 font-medium text-ink backdrop-blur transition-colors hover:border-accent/60"
            >
              <span
                aria-hidden
                className="grid size-8 place-items-center rounded-full bg-ink text-xs text-canvas transition-transform duration-300 group-hover:-rotate-45"
              >
                →
              </span>
              Sou recrutador
            </a>
          </Magnetic>
        </div>
      </div>

      <div ref={box} className="oh-box relative z-10 mt-6 lg:mt-4">
        <div className="oh-stage">
          <svg aria-hidden className="abs lines" viewBox="0 0 1440 981">
            <path className="base" style={{ '--len': '300' } as CSSProperties} d="M203 500C203 640 262 760 420 782" />
            <path className="base" style={{ '--len': '300' } as CSSProperties} d="M1226 576C1222 720 1176 810 1016 828" />
            <path className="pulse" d="M203 500C203 640 262 760 420 782" />
            <path className="pulse r" d="M1226 576C1222 720 1176 810 1016 828" />
          </svg>

          <div aria-hidden className="abs scene">
            <div className="world">
              <span className="halo" />
              <img className="man" src="/miguel-orbit.webp" alt="" width={640} height={480} fetchPriority="high" />
              <div className="ringwrap">
                <div className="orb">
                  <div className="spin" ref={spinRef} />
                </div>
              </div>
            </div>
          </div>

          <a href="#projeto-umbraview" className="card cardL">
            <span className="float">
              <span aria-hidden className="wave">
                <b />
                <b />
                <b />
                <b />
                <b />
              </span>
              <h4>
                <em>1º lugar regional</em>
                <br />
                NASA Space Apps.
              </h4>
              <p>
                Entre 15 projetos,
                <br />
                indicado à fase global.
              </p>
            </span>
          </a>
          <a href="#nexmint" className="card cardR">
            <span className="float">
              <span aria-hidden className="chips">
                <i style={{ background: 'linear-gradient(150deg,#8ff5ea,#00b8aa)' }}>UI</i>
                <i style={{ background: 'linear-gradient(150deg,#b9f0ff,#3fb6e0)' }}>DB</i>
                <i style={{ background: 'linear-gradient(150deg,#d8ffb0,#6fd66a)' }}>AI</i>
                <i className="plus">+</i>
              </span>
              <h4>
                Site sob medida
                <br />a partir de <em>R$ 1.500</em>.
              </h4>
              <p>
                Reunião de escopo
                <br />
                grátis. O código é seu.
              </p>
            </span>
          </a>

          <div aria-hidden className="abs badge">
            <svg className="oh-spinner" viewBox="0 0 92 92">
              <defs>
                <path id="oh-circ" d="M46 46m-37 0a37 37 0 1 1 74 0a37 37 0 1 1 -74 0" />
              </defs>
              <text>
                <textPath href="#oh-circ" startOffset="0" textLength="228">
                  NEXMINT LABS • SITES SOB MEDIDA —
                </textPath>
              </text>
            </svg>
            <svg className="star" viewBox="-15 -15 30 30">
              <path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#00b8aa" />
            </svg>
          </div>

          <span aria-hidden className="abs tl-line corner" />
          <p className="abs corner corner-txt trusted">
            <strong>Full stack em Ribeirão Preto.</strong>
            <br />
            Disponível para projetos e vagas.
          </p>
          <div aria-hidden className="abs techs">
            <i>TS</i>
            <i>JS</i>
            <i>Py</i>
            <i>SQL</i>
            <i className="plus">+</i>
          </div>

          <svg aria-hidden className="abs br-star" viewBox="-11 -12 22 24">
            <path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" fill="#00b8aa" />
          </svg>
          <span aria-hidden className="abs br-line corner" />
          <p aria-hidden className="abs corner corner-txt calm">
            Problema entra.
            <br />
            <strong>Produto sai no ar.</strong>
          </p>
        </div>
      </div>

      {/* Faixa de prova: o que um recrutador e um cliente querem ver em 5 segundos. */}
      <div className="mx-auto max-w-[1200px] px-5 pb-16 md:px-10 md:pb-24">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {PROOF.map((p, i) => (
            <li key={p.k} {...up(0.9 + i * 0.08)} className="bg-canvas p-5 md:p-6">
              <p className="font-display text-[clamp(22px,2.6vw,30px)] font-medium tracking-[-0.03em] text-ink">
                {p.k}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-mute">{p.v}</p>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
