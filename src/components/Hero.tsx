import type { CSSProperties } from 'react';
import { LINKS } from '../data';
import { Btn } from './ui';

/* Hero de autor: o nome em letra gigante atrás, o retrato recortado na
   frente e o texto nas laterais. Nenhum card de imagem: quem segura a
   composição é a tipografia. */

const up = (delay: number) => ({
  'data-reveal': 'load',
  style: { '--d': `${delay}s` } as CSSProperties,
});

const CREDENTIALS = [
  { k: '1º de 15', v: 'NASA Space Apps 2026, etapa Ribeirão Preto' },
  { k: '960', v: 'produtos publicados no Mercado Livre pelo HubML' },
  { k: 'R$ 1.500', v: 'ponto de partida de um site sob medida' },
];

const SOCIAL = [
  { label: 'LinkedIn', href: LINKS.linkedin },
  { label: 'GitHub', href: LINKS.github },
  { label: 'Instagram', href: LINKS.instagram },
];

export default function Hero() {
  return (
    <header id="top" className="hero relative isolate overflow-hidden">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-20 opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[38%] -z-10 h-[70vh] w-[70vh] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_184_170/0.16),transparent)]"
      />

      <div className="relative mx-auto flex min-h-[100dvh] max-w-[1280px] flex-col px-5 pt-24 md:px-10 lg:pt-28">
        <h1 className="hero__name relative z-0 select-none font-display font-bold uppercase leading-[0.8] tracking-[-0.055em]">
          <span className="sr-only">Miguel Berlese, engenheiro de software full stack e co-fundador da NexMint Labs</span>
          <span aria-hidden {...up(0.05)} className="block text-accent">
            Miguel
          </span>
          <span aria-hidden {...up(0.18)} className="block text-right text-ink">
            Berlese
          </span>
        </h1>

        <img
          {...up(0.3)}
          src="/miguel-hero.webp"
          alt="Miguel Berlese de braços cruzados"
          width={800}
          height={1000}
          fetchPriority="high"
          className="hero__portrait pointer-events-none relative z-10 mx-auto -mt-[14vw] w-[min(88vw,420px)] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:w-auto lg:-translate-x-1/2"
        />

        <div className="relative z-20 -mt-24 grid gap-10 bg-gradient-to-t from-canvas from-60% to-transparent pb-10 pt-24 lg:mt-auto lg:grid-cols-[minmax(0,390px)_1fr_minmax(0,280px)] lg:bg-none lg:pb-12 lg:pt-0">
          <div>
            <p {...up(0.4)} className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
              <span className="block text-ink">Engenheiro de software</span>
              <span className="mt-1.5 block">
                Full stack <span className="text-accent">/</span> co-fundador da NexMint
              </span>
            </p>
            <p
              {...up(0.48)}
              className="mt-4 font-display text-[clamp(24px,2.4vw,30px)] font-medium leading-[1.08] tracking-[-0.03em] text-ink"
            >
              Transformo problema em produto no ar.
            </p>
            <span {...up(0.55)} aria-hidden className="mt-5 block h-px w-12 bg-accent" />
            <p {...up(0.6)} className="mt-5 max-w-[38ch] text-[15px] leading-[1.65] text-dim">
              Sites, sistemas e IA aplicada, do escopo ao deploy. React, TypeScript, Node e Python, com teste antes do
              código.
            </p>
            <div {...up(0.7)} className="mt-7 flex flex-wrap gap-x-4 gap-y-5">
              <Btn href="#nexmint">
                Quero um site <span aria-hidden>→</span>
              </Btn>
              <Btn href="#projetos" variant="ghost">
                Ver projetos
              </Btn>
            </div>
          </div>

          <div className="hidden lg:block" />

          <div className="flex flex-col justify-end gap-8">
            <dl {...up(0.8)} className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-0">
              {CREDENTIALS.map((c) => (
                <div key={c.k} className="border-t border-line pt-3 lg:py-4">
                  <dt className="font-display text-[clamp(20px,2vw,26px)] font-medium tracking-[-0.03em] text-ink">
                    {c.k}
                  </dt>
                  <dd className="mt-1 text-[12.5px] leading-snug text-mute">{c.v}</dd>
                </div>
              ))}
            </dl>
            <p {...up(0.9)} className="toque-alvo flex flex-wrap items-center gap-x-2 text-sm text-dim">
              {SOCIAL.map((s, i) => (
                <span key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                    {s.label}
                  </a>
                  {i < SOCIAL.length - 1 && <span className="ml-2 text-accent">/</span>}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
