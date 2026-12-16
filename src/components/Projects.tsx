import { useState } from 'react';
import { CASES } from '../data';
import { reveal } from './motion';
import { Eyebrow, Reveal, SplitWords } from './ui';

function Row({ label, children }: { label: string; children: string }) {
  return (
    <div className="grid gap-1.5 py-4 sm:grid-cols-[118px_1fr] sm:gap-6">
      <dt className="pt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute">{label}</dt>
      <dd className="text-[15px] leading-[1.7] text-dim">{children}</dd>
    </div>
  );
}

/* Lista editorial: cada projeto é uma linha (nome, promessa, tipo e o
   número que resume). Clicar abre o case logo abaixo, sem girar nada. */
function CaseList() {
  const [open, setOpen] = useState(0);

  return (
    <ul className="border-t border-line">
      {CASES.map((c, i) => {
        const on = open === i;
        return (
          <li key={c.id} id={`projeto-${c.id}`} {...reveal(i * 0.05)} className="border-b border-line">
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`case-${c.id}`}
                onClick={() => setOpen(on ? -1 : i)}
                className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 text-left md:grid-cols-[minmax(0,260px)_1fr_auto_32px] md:py-8"
              >
                <span
                  className={`font-display text-[clamp(26px,3.2vw,40px)] font-medium leading-none tracking-[-0.04em] transition-colors ${
                    on ? 'text-accent' : 'text-ink group-hover:text-accent'
                  }`}
                >
                  {c.name.split(' ')[0]}
                </span>
                <span className="order-3 col-span-2 text-[15px] leading-snug text-dim md:order-none md:col-span-1">
                  {c.headline}
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-mute md:block">{c.kind}</span>
                <span
                  aria-hidden
                  className={`grid size-8 place-items-center rounded-full border text-sm transition-all duration-300 ${
                    on ? 'rotate-45 border-accent text-accent' : 'border-line text-dim group-hover:border-ink/30'
                  }`}
                >
                  +
                </span>
              </button>
            </h3>

            <div
              id={`case-${c.id}`}
              className={`grid transition-[grid-template-rows] duration-500 ease-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden" inert={!on}>
                <div className="grid gap-8 pb-10 md:grid-cols-[minmax(0,260px)_1fr] md:gap-x-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{c.status}</p>
                    <p className="mt-5 font-display text-[clamp(34px,3.6vw,46px)] font-medium leading-[0.9] tracking-[-0.045em] text-ink">
                      {c.figure.k}
                    </p>
                    <p className="mt-2 max-w-[24ch] text-[13px] leading-snug text-mute">{c.figure.v}</p>
                  </div>
                  <div>
                    <dl className="divide-y divide-line/70 border-y border-line/70">
                      <Row label="Problema">{c.problem}</Row>
                      <Row label="O que eu fiz">{c.role}</Row>
                      <Row label="Resultado">{c.result}</Row>
                    </dl>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                      <p className="font-mono text-[12px] leading-relaxed text-mute">
                        <span className="sr-only">Tecnologias: </span>
                        {c.stack.join('  /  ')}
                      </p>
                      {c.page && (
                        <a
                          href={c.page}
                          tabIndex={on ? 0 : -1}
                          className="group/cta inline-flex items-center gap-3 rounded-full border border-accent/50 px-5 py-2.5 text-sm text-ink transition-colors hover:bg-accent hover:text-canvas"
                        >
                          Ver o case completo, com fotos e vídeo
                          <span aria-hidden className="transition-transform group-hover/cta:translate-x-1">→</span>
                        </a>
                      )}
                      {c.links.length > 0 && (
                        <div className="flex flex-wrap gap-x-5 gap-y-2">
                          {c.links.map((l) => (
                            <a
                              key={l.href}
                              href={l.href}
                              target="_blank"
                              rel="noreferrer"
                              tabIndex={on ? 0 : -1}
                              className="text-sm text-ink underline decoration-line underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
                            >
                              {l.label} ↗
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function Projects() {
  return (
    <section id="projetos" className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
      <Reveal>
        <Eyebrow>Trabalho selecionado</Eyebrow>
      </Reveal>
      <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <h2
          aria-label="Produtos em produção, não protótipos."
          className="max-w-[18ch] text-[clamp(34px,5.4vw,56px)] font-medium leading-[1.02] tracking-[-0.04em]"
        >
          <SplitWords text="Produtos em produção," stagger={0.06} />
          <span className="text-mute">
            <SplitWords text="não protótipos." delay={0.25} stagger={0.06} />
          </span>
        </h2>
        <Reveal delay={0.2}>
          <p className="max-w-[40ch] text-sm leading-[1.6] text-dim">
            Clique num projeto para abrir o case: o problema, o que eu fiz e o que mudou depois.
          </p>
        </Reveal>
      </div>

      <CaseList />
    </section>
  );
}
