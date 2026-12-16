import type { CSSProperties } from 'react';
import { Magnetic, SplitWords } from './ui';

/* Tudo aqui entra com `data-reveal="load"`: o hero nasce em tela, então a
   animação é keyframe puro e roda antes do JS montar. */
const up = (delay: number) => ({
  'data-reveal': 'load',
  style: { '--d': `${delay}s` } as CSSProperties,
});

const TERMINAL = [
  { t: '$ git push origin main', c: 'text-dim' },
  { t: '✓ testes passaram', c: 'text-accent' },
  { t: '✓ build ok · mobile first', c: 'text-accent' },
  { t: '→ deploy: seunegocio.com.br no ar', c: 'text-ink' },
];

const PROOF = [
  { k: '1º lugar', v: 'NASA Space Apps 2026 · Ribeirão Preto' },
  { k: '960', v: 'produtos publicados no Mercado Livre' },
  { k: 'Único dev', v: 'da Linka Comunicações' },
  { k: 'R$ 1.500', v: 'site sob medida pela NexMint' },
];

export default function Hero() {
  return (
    // `overflow-x-clip`, não `hidden`: corta o halo sem criar scrollport.
    <header id="top" className="relative isolate overflow-x-clip">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_184_170/0.16),transparent)] blur-3xl"
      />

      <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-40">
        <div className="grid items-center gap-14 lg:grid-cols-[58fr_42fr] lg:gap-12">
          <div>
            <p
              {...up(0)}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 font-mono text-xs text-dim backdrop-blur"
            >
              <span aria-hidden className="relative inline-flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Disponível para projetos e vagas<span className="hidden sm:inline"> · Ribeirão Preto, SP</span>
            </p>

            <h1
              aria-label="Miguel Ribas Berlese"
              className="text-[clamp(44px,8vw,84px)] font-medium leading-[0.92] tracking-[-0.045em]"
            >
              <SplitWords text="Miguel Ribas Berlese" delay={0.1} stagger={0.07} load />
            </h1>

            <p
              {...up(0.4)}
              className="mt-6 max-w-[22ch] font-display text-[clamp(22px,3vw,32px)] font-medium leading-[1.15] tracking-[-0.02em]"
            >
              <span className="text-gradient">Transformo problema em produto no ar.</span>
            </p>

            <p {...up(0.5)} className="mt-5 max-w-[52ch] text-base leading-[1.65] text-dim md:text-lg">
              Desenvolvedor full stack e co-fundador da <span className="text-ink">NexMint Labs</span>. React,
              TypeScript, Node e IA aplicada — da modelagem ao deploy, com teste antes do código.
            </p>

            {/* Duas portas: quem chegou contratando e quem chegou precisando de um site. */}
            <div {...up(0.6)} className="mt-9 grid gap-3 sm:grid-cols-2 sm:max-w-[560px]">
              <Magnetic className="w-full">
                <a
                  href="#projetos"
                  className="group flex w-full items-center justify-between gap-3 rounded-2xl bg-ink px-5 py-4 text-canvas transition-colors hover:bg-white"
                >
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-canvas/60">
                      Recrutador
                    </span>
                    <span className="block font-medium">Ver projetos</span>
                  </span>
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </Magnetic>
              <Magnetic className="w-full">
                <a
                  href="#nexmint"
                  className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4 text-ink transition-colors hover:border-accent hover:bg-accent/15"
                >
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                      Empresa
                    </span>
                    <span className="block font-medium">Quero um site</span>
                  </span>
                  <span aria-hidden className="text-accent transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Retrato servido de /public e sem fade: é o elemento de LCP.
              O parallax vem do ScrollFX. */}
          <div data-parallax="0.08" className="relative mx-auto w-full max-w-[400px] lg:mr-0">
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(0_184_170/0.22),transparent)] blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[22px] border border-line">
              <img
                src="/miguel.webp"
                alt="Retrato de Miguel Ribas Berlese"
                width={400}
                height={480}
                decoding="async"
                fetchPriority="high"
                className="aspect-[5/6] w-full object-cover object-top grayscale-[35%]"
              />
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-canvas/90 to-transparent"
              />
            </div>

            <a
              href="#projeto-umbraview"
              {...up(0.9)}
              className="absolute -right-2 top-6 flex items-center gap-2 rounded-full border border-accent/40 bg-canvas/85 px-3 py-1.5 font-mono text-[11px] text-ink backdrop-blur-md transition-colors hover:border-accent sm:-right-6"
            >
              <span aria-hidden>🏆</span> 1º lugar regional · NASA Space Apps
            </a>

            {/* Terminal: cada linha "digita" por clip-path, sem JS. */}
            <div
              aria-hidden
              {...up(0.7)}
              className="absolute -bottom-8 -left-2 w-[88%] max-w-[330px] sm:-left-10"
            >
              <div className="animate-float rounded-xl border border-line bg-surface/90 p-4 font-mono text-[11.5px] leading-[1.9] backdrop-blur-md">
                <div className="mb-2 flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-surface-hi" />
                  <span className="size-2.5 rounded-full bg-surface-hi" />
                  <span className="size-2.5 rounded-full bg-accent/70" />
                </div>
                {TERMINAL.map((l, i) => (
                  <div
                    key={l.t}
                    className={`type__line whitespace-nowrap ${l.c}`}
                    style={{ '--d': `${1.1 + i * 0.85}s` } as CSSProperties}
                  >
                    {l.t}
                  </div>
                ))}
                <span className="animate-blink inline-block h-3.5 w-2 translate-y-0.5 bg-accent" />
              </div>
            </div>
          </div>
        </div>

        {/* Faixa de prova: o que um recrutador e um cliente querem ver em 5 segundos. */}
        <ul className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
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
