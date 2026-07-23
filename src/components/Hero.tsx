import { m } from 'framer-motion';

const EASE = [0.44, 0, 0.56, 1] as const;
const up = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay, ease: EASE },
});

export default function Hero() {
  return (
    <header id="top" className="mx-auto max-w-[1200px] px-5 pb-20 pt-32 md:px-10 md:pb-28 md:pt-44">
      <div className="grid items-center gap-12 md:grid-cols-[55fr_45fr] md:gap-16">
        <div>
          <m.p {...up(0)} className="mb-6 font-mono text-xs uppercase tracking-[0.01em] text-accent">
            Ribeirão Preto, SP — Brasil
          </m.p>

          <m.h1
            {...up(0.06)}
            className="text-[clamp(40px,7vw,64px)] font-medium leading-[0.9] tracking-[-0.04em]"
          >
            Miguel Ribas Berlese
          </m.h1>

          <m.p
            {...up(0.12)}
            className="mt-6 text-[clamp(18px,2.4vw,24px)] font-normal leading-[1.35] tracking-[-0.01em] text-dim"
          >
            Co-fundador da NexMint Labs · Full-stack Developer
          </m.p>

          <m.p {...up(0.18)} className="mt-4 max-w-[46ch] text-base leading-[1.5] text-mute">
            Resolvo problemas complexos com arquitetura limpa e IA.
          </m.p>

          <m.div {...up(0.24)} className="mt-10 flex flex-wrap gap-3">
            <a
              href="#projetos"
              className="rounded bg-ink px-5 py-3 text-sm text-canvas transition-opacity hover:opacity-80"
            >
              Ver projetos
            </a>
            <a
              href="https://wa.me/5516994016174"
              target="_blank"
              rel="noreferrer"
              className="rounded border border-surface-hi px-5 py-3 text-sm text-ink transition-colors hover:bg-surface"
            >
              Falar comigo
            </a>
          </m.div>
        </div>

        {/* Snellenberg: retrato deslocado, sem moldura decorativa.
            Sem fade de entrada e servido de /public: é o elemento de LCP —
            opacity 0 e URL descoberta só depois do bundle atrasavam a pintura. */}
        <div className="justify-self-center md:justify-self-end">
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
