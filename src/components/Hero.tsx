import type { CSSProperties } from 'react';
import { Magnetic, SplitWords } from './ui';

/* Tudo aqui entra com `data-reveal="load"`: o hero nasce em tela, então não faz
   sentido esperar observer nenhum — a animação é keyframe puro e roda antes do
   JS montar. */
const up = (delay: number) => ({
  'data-reveal': 'load',
  style: { '--d': `${delay}s` } as CSSProperties,
});

export default function Hero() {
  return (
    // `overflow-x-clip` e não `hidden`: o halo do retrato passa da tela em 375px,
    // e `clip` corta sem criar scrollport — `hidden` aqui voltaria a quebrar sticky.
    <header
      id="top"
      className="mx-auto max-w-[1200px] overflow-x-clip px-5 pb-20 pt-32 md:px-10 md:pb-28 md:pt-44"
    >
      <div className="grid items-center gap-12 md:grid-cols-[55fr_45fr] md:gap-16">
        <div>
          <p
            {...up(0)}
            className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.01em] text-accent"
          >
            <span aria-hidden className="h-px w-8 bg-accent/50" />
            Ribeirão Preto, SP — Brasil
          </p>

          <h1
            aria-label="Miguel Ribas Berlese"
            className="text-[clamp(40px,7vw,64px)] font-medium leading-[0.95] tracking-[-0.04em]"
          >
            <SplitWords text="Miguel Ribas Berlese" delay={0.1} stagger={0.07} load />
          </h1>

          <p
            {...up(0.4)}
            className="mt-6 text-[clamp(18px,2.4vw,24px)] font-normal leading-[1.35] tracking-[-0.01em] text-dim"
          >
            Co-fundador da <span className="text-accent">NexMint Labs</span> · Full-stack Developer
          </p>

          <p {...up(0.48)} className="mt-4 max-w-[46ch] text-base leading-[1.5] text-mute">
            Resolvo problemas complexos com arquitetura limpa e IA.
          </p>

          <div {...up(0.56)} className="mt-10 flex flex-wrap gap-3">
            <Magnetic>
              <a
                href="#projetos"
                className="inline-block rounded bg-ink px-5 py-3 text-sm text-canvas transition-opacity hover:opacity-80"
              >
                Ver projetos
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="https://wa.me/5516994016174"
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded border border-surface-hi px-5 py-3 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Falar comigo
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Snellenberg: retrato deslocado, sem moldura decorativa.
            Sem fade de entrada e servido de /public: é o elemento de LCP —
            opacity 0 e URL descoberta só depois do bundle atrasavam a pintura.
            O parallax vem do ScrollFX, que escreve o transform direto aqui. */}
        <div data-parallax="0.09" className="relative justify-self-center md:justify-self-end">
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(121_156_146/0.18),transparent)] blur-2xl"
          />
          <img
            src="/miguel.webp"
            alt="Retrato de Miguel Ribas Berlese"
            width={400}
            height={480}
            decoding="async"
            fetchPriority="high"
            className="h-[420px] w-full max-w-[360px] rounded-[10px] object-cover object-top grayscale md:h-[480px] md:max-w-[400px]"
          />
        </div>
      </div>
    </header>
  );
}
