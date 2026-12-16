import { CASES, type Case } from '../data';
import Hackathon from './Hackathon';
import { Counter, Eyebrow, Reveal, SplitWords, Spotlight } from './ui';

function Block({ label, children, wide }: { label: string; children: string; wide?: boolean }) {
  return (
    <div className={wide ? 'case__wide' : undefined}>
      <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-accent">{label}</p>
      <p className="text-[15px] leading-[1.65] text-dim">{children}</p>
    </div>
  );
}

function CaseCard({ c, index }: { c: Case; index: number }) {
  return (
    <Spotlight flow className="case h-full rounded-3xl">
      <article
        id={`projeto-${c.id}`}
        className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 md:p-8"
      >
        <header className="mb-6 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
          <div>
            <p className="mb-2 font-mono text-xs text-mute">
              {String(index + 1).padStart(2, '0')} · {c.kind}
            </p>
            <h3 className="text-[clamp(26px,3vw,34px)] font-medium leading-none tracking-[-0.03em]">{c.name}</h3>
          </div>
          <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent">
            {c.status}
          </span>
        </header>

        <p className="mb-7 max-w-[30ch] font-display text-[clamp(20px,2.2vw,26px)] font-medium leading-[1.25] tracking-[-0.02em]">
          {c.headline}
        </p>

        <div className="case__body mb-8">
          <Block label="Problema">{c.problem}</Block>
          <Block label="Resultado">{c.result}</Block>
          <Block label="O que eu fiz" wide>
            {c.role}
          </Block>
        </div>

        {c.metric && (
          <p className="mb-8 flex items-baseline gap-3 border-t border-line pt-6">
            <Counter
              to={c.metric.value}
              prefix={c.metric.prefix}
              suffix={c.metric.suffix}
              className="font-display text-[clamp(44px,6vw,64px)] font-medium leading-none tracking-[-0.05em] text-accent"
            />
            <span className="font-mono text-xs uppercase tracking-[0.04em] text-mute">{c.metric.label}</span>
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
            {c.stack.map((s) => (
              <li
                key={s}
                className="rounded-full border border-line px-3 py-1 font-mono text-xs text-mute transition-colors duration-300 hover:border-accent/40 hover:text-accent"
              >
                {s}
              </li>
            ))}
          </ul>
          {c.links.length > 0 && (
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {c.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent"
                >
                  {l.label}
                  <span aria-hidden className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </article>
    </Spotlight>
  );
}

export default function Projects() {
  const [first, ...rest] = CASES;

  return (
    <section id="projetos" className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
      <Reveal>
        <Eyebrow>Trabalho selecionado</Eyebrow>
      </Reveal>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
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
            Cada case mostra o problema, o que eu fiz com as minhas mãos e o que mudou depois.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-4">
        <Reveal>
          <CaseCard c={first} index={0} />
        </Reveal>
        <Hackathon />
        <div className="grid gap-4 lg:grid-cols-2">
          {rest.map((c, i) => (
            <Reveal key={c.id} delay={(i % 2) * 0.08} className={`h-full ${i === rest.length - 1 && rest.length % 2 ? 'lg:col-span-2' : ''}`}>
              <CaseCard c={c} index={i + 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
