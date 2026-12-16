import { LINKS, TIMELINE, WA_RECRUTADOR } from '../data';
import { Btn, Reveal } from './ui';
import { reveal } from './motion';

export default function About() {
  return (
    <section id="trajetoria" className="seam relative">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        {/* Lâmpada: o feixe abre quando a seção entra e ilumina a frase. */}
        <div data-reveal="view" className="lamp relative isolate -mx-5 mb-16 flex flex-col items-center overflow-hidden px-5 pt-36 md:-mx-10 md:px-10 text-center md:mb-24 md:pt-44">
          <div aria-hidden className="lamp__light">
            <span className="lamp__cone lamp__cone--l" />
            <span className="lamp__cone lamp__cone--r" />
            <span className="lamp__glow" />
            <span className="lamp__core" />
            <span className="lamp__bar" />
          </div>
          <p className="relative font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Trajetória</p>
          <h2
            aria-label="Software só vale o que resolve. O resto é decoração."
            className="lamp__title relative mt-5 max-w-[16ch] text-balance font-display text-[clamp(36px,6vw,72px)] font-medium leading-[1.02] tracking-[-0.045em]"
          >
            Software só vale o que resolve.{' '}
            <span className="text-mute">O resto é decoração.</span>
          </h2>
        </div>

        <div className="grid gap-14 lg:grid-cols-[50fr_50fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.1} blur>
              <div className="max-w-[58ch] space-y-5 text-base leading-[1.7] text-dim">
                <p>
                  Estudo Engenharia de Software na UNAERP e construo produto desde antes de me formar: fui o único
                  desenvolvedor de uma agência, co-fundei a NexMint Labs e levei o 1º lugar regional no NASA Space
                  Apps Challenge 2026 com uma equipe de cinco.
                </p>
                <p>
                  Trabalho com processo: tarefa com critério de aceite, plano antes do código, teste primeiro e revisão
                  em Pull Request. Uso IA como ferramenta de engenharia (Claude API em produção, automações com n8n)
                  e sei conferir o que ela entrega.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap gap-x-4 gap-y-5">
                <Btn href={WA_RECRUTADOR}>
                  Conversar sobre uma vaga <span aria-hidden>→</span>
                </Btn>
                <Btn href={LINKS.linkedin} variant="ghost">
                  LinkedIn ↗
                </Btn>
                <Btn href={LINKS.github} variant="ghost">
                  GitHub ↗
                </Btn>
              </div>
            </Reveal>
          </div>

          {/* Linha do tempo: o traço vertical acende de cima pra baixo conforme entra. */}
          <ol className="relative">
            <span aria-hidden className="absolute bottom-3 left-[7px] top-3 w-px bg-line" />
            <span aria-hidden className="tl-fill absolute bottom-3 left-[7px] top-3 w-px origin-top bg-accent" />
            {TIMELINE.map((t, i) => (
              <li key={t.title} {...reveal(i * 0.08)} className="relative pb-6 pl-10 last:pb-0">
                <span
                  aria-hidden
                  className="absolute left-0 top-7 grid size-[15px] place-items-center rounded-full border border-accent/50 bg-canvas"
                >
                  <span className="size-[5px] rounded-full bg-accent" />
                </span>
                <div className="rounded-2xl border border-line bg-surface p-5 transition-colors duration-500 hover:border-accent/40 md:p-6">
                    <p className="mb-2 font-mono text-xs uppercase tracking-[0.06em] text-accent">{t.when}</p>
                    <h3 className="mb-2 text-lg font-medium leading-snug tracking-[-0.01em]">{t.title}</h3>
                    <p className="text-sm leading-[1.6] text-dim">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
