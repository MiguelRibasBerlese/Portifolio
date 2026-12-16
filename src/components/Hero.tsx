import type { CSSProperties } from 'react';

/* Hero em duas colunas: a promessa à esquerda e, à direita, um "dossiê":
   o retrato num quadro e três provas reais (telas e foto do hackathon) que
   se abrem em leque na entrada. Nada girando sem parar, nenhum card vazio. */

const up = (delay: number) => ({
  'data-reveal': 'load',
  style: { '--d': `${delay}s` } as CSSProperties,
});

const CREDENTIALS = [
  { k: '1º de 15', v: 'NASA Space Apps 2026, etapa Ribeirão Preto' },
  { k: '960', v: 'produtos publicados no Mercado Livre pelo HubML' },
  { k: 'R$ 1.500', v: 'ponto de partida de um site sob medida' },
];

/** Cada prova é uma imagem de verdade, com legenda fora da foto. */
const PROOFS = [
  { src: '/tiles/umbraview-logo.webp', cap: 'UmbraView', sub: 'Painel lunar', href: '#projeto-umbraview', x: '0%', y: '6%', r: '-7deg', d: 0.55 },
  { src: '/tiles/hack-ranking.webp', cap: 'Classificação', sub: '1º lugar regional', href: '#projeto-umbraview', x: '54%', y: '0%', r: '5deg', d: 0.7 },
  { src: '/tiles/site-nexmint.webp', cap: 'NexMint Labs', sub: 'Sites sob medida', href: '#nexmint', x: '24%', y: '40%', r: '-2deg', d: 0.85 },
];

export default function Hero() {
  return (
    <header id="top" className="relative isolate overflow-x-clip">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10 opacity-60" />

      <div className="mx-auto grid min-h-[100dvh] max-w-[1200px] items-center gap-14 px-5 pb-16 pt-28 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pb-20 lg:pt-32">
        <div>
          <p {...up(0)} className="mb-7 font-mono text-xs uppercase tracking-[0.12em] text-dim">
            Miguel Ribas Berlese
            <span className="mx-2 text-line">/</span>
            <span className="text-accent">full stack e co-fundador da NexMint</span>
          </p>

          <h1 className="text-balance font-display text-[clamp(38px,4.4vw,60px)] font-medium leading-[0.98] tracking-[-0.045em]">
            <span className="sr-only">Miguel Ribas Berlese: </span>
            <span {...up(0.1)} className="block">
              Transformo problema
            </span>
            <span {...up(0.22)} className="block text-accent">
              em produto no ar.
            </span>
          </h1>

          <p {...up(0.35)} className="mt-7 max-w-[46ch] text-base leading-[1.65] text-dim md:text-[17px]">
            Sites, sistemas e IA aplicada, do escopo ao deploy. React, TypeScript, Node e Python, com teste antes do
            código.
          </p>

          <div {...up(0.45)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#nexmint"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-ink px-6 font-medium text-canvas transition-colors hover:bg-accent-hi"
            >
              Quero um site <span aria-hidden>→</span>
            </a>
            <a
              href="#projetos"
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-line px-6 font-medium text-ink transition-colors hover:border-ink/40"
            >
              Ver projetos
            </a>
          </div>

          <dl {...up(0.55)} className="mt-14 grid max-w-[560px] grid-cols-3 border-t border-line pt-6">
            {CREDENTIALS.map((c, i) => (
              <div key={c.k} className={i ? 'border-l border-line pl-4 md:pl-6' : 'pr-4'}>
                <dt className="font-display text-[clamp(20px,2.2vw,26px)] font-medium tracking-[-0.03em] text-ink">
                  {c.k}
                </dt>
                <dd className="mt-1.5 text-[12.5px] leading-snug text-mute">{c.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Dossiê: retrato no quadro + três provas em leque. */}
        <div className="dossier relative mx-auto aspect-[5/6] w-full max-w-[480px] lg:mr-0">
          <figure
            {...up(0.2)}
            className="absolute right-0 top-0 h-[74%] w-[76%] overflow-hidden rounded-[22px] border border-line bg-[radial-gradient(120%_80%_at_50%_100%,rgb(0_184_170/0.22),transparent_60%),linear-gradient(180deg,#0d1114,#06080a)]"
          >
            <div aria-hidden className="grid-bg absolute inset-0 opacity-40" />
            <img
              src="/miguel-orbit.webp"
              alt="Retrato de Miguel Ribas Berlese"
              width={800}
              height={600}
              fetchPriority="high"
              className="absolute bottom-0 left-1/2 w-[135%] max-w-none -translate-x-1/2"
            />
            <figcaption className="absolute left-4 top-4 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
              Ribeirão Preto, SP
            </figcaption>
          </figure>

          <ul className="absolute inset-x-0 bottom-0 h-[50%]">
            {PROOFS.map((p) => (
              <li
                key={p.src}
                className="proof absolute w-[46%]"
                style={{ '--r': p.r, '--d': `${p.d}s`, left: p.x, top: p.y } as CSSProperties}
              >
                <a
                  href={p.href}
                  className="block rounded-xl border border-line bg-surface p-1.5 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.9)] transition-colors hover:border-ink/30"
                >
                  <img
                    src={p.src}
                    alt=""
                    width={480}
                    height={360}
                    className="aspect-[4/3] w-full rounded-lg object-cover object-top"
                  />
                  <span className="flex items-baseline justify-between gap-2 px-1.5 pb-1 pt-2">
                    <span className="truncate text-[12.5px] font-medium text-ink">{p.cap}</span>
                    <span className="hidden truncate font-mono text-[10px] text-mute sm:inline">{p.sub}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
