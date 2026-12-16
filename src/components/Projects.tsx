import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CASES } from '../data';
import { semMovimento } from './motion';
import { Eyebrow, Reveal, SplitWords } from './ui';

function Row({ label, children }: { label: string; children: string }) {
  return (
    <div className="grid gap-1.5 py-4 sm:grid-cols-[110px_1fr] sm:gap-6">
      <dt className="pt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute">{label}</dt>
      <dd className="text-[15px] leading-[1.7] text-dim">{children}</dd>
    </div>
  );
}

/* Leitura guiada pela rolagem: à esquerda, os nomes dos projetos ficam fixos
   e grandes, e o que está em leitura acende. À direita, cada case abre como um
   card (a moldura se desenha de cima para baixo) quando chega ao meio da tela,
   e os que já passaram ou ainda vêm ficam apagados. Clicar num nome leva ao
   case. No celular, o nome vai em cima de cada case. */
function CaseList() {
  const [ativo, setAtivo] = useState(0);
  const [abertos, setAbertos] = useState<Set<number>>(() => new Set([0]));
  const blocos = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          const i = Number((e.target as HTMLElement).dataset.i);
          setAtivo(i);
          setAbertos((s) => (s.has(i) ? s : new Set(s).add(i)));
        }
      },
      { rootMargin: '-42% 0px -42% 0px' },
    );
    blocos.current.forEach((b) => b && io.observe(b));
    return () => io.disconnect();
  }, []);

  const ir = (i: number) =>
    blocos.current[i]?.scrollIntoView({ behavior: semMovimento() ? 'auto' : 'smooth', block: 'center' });

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <nav aria-label="Projetos" className="hidden lg:block">
        <ol className="sticky top-[18vh] space-y-1">
          {CASES.map((c, i) => {
            const on = ativo === i;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-current={on ? 'true' : undefined}
                  onClick={() => ir(i)}
                  className="group flex w-full items-baseline gap-4 py-1.5 text-left"
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums transition-colors duration-500 ${on ? 'text-accent' : 'text-mute/60'}`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`font-display text-[clamp(40px,4.6vw,68px)] font-medium leading-[1] tracking-[-0.05em] transition-[color,opacity,transform] duration-500 ease-[var(--ease-expo)] ${
                      on ? 'translate-x-2 text-ink' : 'text-ink/20 group-hover:text-ink/45'
                    }`}
                  >
                    {c.name.split(' ')[0]}
                    {on && <span className="text-accent">.</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <ul className="space-y-6 lg:space-y-[18vh] lg:py-[8vh]">
        {CASES.map((c, i) => {
          const on = ativo === i;
          const aberto = abertos.has(i);
          return (
            <li
              key={c.id}
              id={`projeto-${c.id}`}
              data-i={i}
              ref={(el) => void (blocos.current[i] = el)}
              data-aberto={aberto ? '' : undefined}
              className={`case-card scroll-mt-28 transition-opacity duration-500 ${on ? 'opacity-100' : 'lg:opacity-40'}`}
            >
              <article
                className={`rounded-2xl border bg-surface/50 p-6 transition-colors duration-500 md:p-9 ${
                  on ? 'border-accent/40' : 'border-line'
                }`}
              >
                <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="font-display text-[clamp(32px,8vw,44px)] font-medium leading-none tracking-[-0.045em] text-ink lg:sr-only">
                    {c.name.split(' ')[0]}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{c.status}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{c.kind}</p>
                </header>

                <p className="case-card__in mt-5 max-w-[30ch] font-display text-[clamp(22px,2.2vw,28px)] font-medium leading-[1.15] tracking-[-0.03em] text-ink">
                  {c.headline}
                </p>

                <div className="case-card__in mt-7 flex items-baseline gap-4 border-y border-line/70 py-5" style={{ '--d': '0.08s' } as CSSProperties}>
                  <p className="font-display text-[clamp(34px,3.4vw,44px)] font-medium leading-[0.9] tracking-[-0.045em] text-accent-hi">
                    {c.figure.k}
                  </p>
                  <p className="max-w-[28ch] text-[13px] leading-snug text-mute">{c.figure.v}</p>
                </div>

                <dl className="case-card__in divide-y divide-line/70 border-b border-line/70" style={{ '--d': '0.16s' } as CSSProperties}>
                  <Row label="Problema">{c.problem}</Row>
                  <Row label="O que eu fiz">{c.role}</Row>
                  <Row label="Resultado">{c.result}</Row>
                </dl>

                <div className="case-card__in mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4" style={{ '--d': '0.24s' } as CSSProperties}>
                  <p className="font-mono text-[12px] leading-relaxed text-mute">
                    <span className="sr-only">Tecnologias: </span>
                    {c.stack.join('  /  ')}
                  </p>
                  {c.page && (
                    <a
                      href={c.page}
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
                          className="text-sm text-ink underline decoration-line underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
                        >
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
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
            Role para abrir cada case: o problema, o que eu fiz e o que mudou depois.
          </p>
        </Reveal>
      </div>

      <CaseList />
    </section>
  );
}
