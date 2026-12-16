import { LINKS, TIMELINE, WA_RECRUTADOR } from '../data';
import { Eyebrow, Reveal, SplitWords, Spotlight } from './ui';
import { reveal } from './motion';

export default function About() {
  return (
    <section id="trajetoria" className="seam relative">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[50fr_50fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow>Trajetória</Eyebrow>
            </Reveal>
            <h2
              aria-label="Software só vale o que resolve. O resto é decoração."
              className="mb-8 max-w-[18ch] text-[clamp(30px,4.6vw,48px)] font-medium leading-[1.08] tracking-[-0.035em]"
            >
              <SplitWords text="Software só vale o que resolve." stagger={0.06} />
              <span className="text-mute">
                <SplitWords text="O resto é decoração." delay={0.3} stagger={0.06} />
              </span>
            </h2>

            <Reveal delay={0.1} blur>
              <div className="max-w-[58ch] space-y-5 text-base leading-[1.7] text-dim">
                <p>
                  Estudo Engenharia de Software na UNAERP e construo produto desde antes de me formar: fui o único
                  desenvolvedor de uma agência, co-fundei a NexMint Labs e levei o 1º lugar regional no NASA Space
                  Apps Challenge 2026 com uma equipe de cinco.
                </p>
                <p>
                  Trabalho com processo: tarefa com critério de aceite, plano antes do código, teste primeiro e revisão
                  em Pull Request. Uso IA como ferramenta de engenharia — Claude API em produção, automações com n8n —
                  e sei conferir o que ela entrega.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={WA_RECRUTADOR}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-white"
                >
                  Conversar sobre uma vaga <span aria-hidden>→</span>
                </a>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  LinkedIn <span aria-hidden>↗</span>
                </a>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  GitHub <span aria-hidden>↗</span>
                </a>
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
                <Spotlight flow className="rounded-2xl">
                  <div className="rounded-2xl border border-line bg-surface p-5 md:p-6">
                    <p className="mb-2 font-mono text-xs uppercase tracking-[0.06em] text-accent">{t.when}</p>
                    <h3 className="mb-2 text-lg font-medium leading-snug tracking-[-0.01em]">{t.title}</h3>
                    <p className="text-sm leading-[1.6] text-dim">{t.text}</p>
                  </div>
                </Spotlight>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
