import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { STACK, type Ferramenta } from '../data';
import { semMovimento } from './motion';
import { Eyebrow, Reveal } from './ui';

/* Sigla da ferramenta no selo do card: "Claude Code" vira CC, "React 19" vira Re. */
function sigla(nome: string) {
  const partes = nome.replace(/[^\p{L}\p{N} ]/gu, ' ').split(' ').filter((w) => /^\p{L}/u.test(w));
  return partes.length > 1 ? (partes[0][0] + partes[1][0]).toUpperCase() : nome.slice(0, 2);
}

function Tile({ t }: { t: Ferramenta }) {
  return (
    <li className="group/tile relative flex flex-col gap-3 rounded-xl border border-line bg-canvas/60 p-5 transition-colors duration-300 hover:border-accent/40">
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/10 font-display text-[15px] font-semibold tracking-[-0.02em] text-accent-hi transition-colors group-hover/tile:bg-accent/20"
        >
          {sigla(t.name)}
        </span>
        <h4 className="font-display text-[18px] font-medium tracking-[-0.02em] text-ink">{t.name}</h4>
      </div>
      <p className="text-[14px] leading-[1.6] text-dim">{t.use}</p>
      <ul aria-label="Onde usei" className="mt-auto flex flex-wrap gap-1.5 pt-1">
        {t.onde.map((o) => (
          <li key={o} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10.5px] tracking-[0.04em] text-mute">
            {o}
          </li>
        ))}
      </ul>
    </li>
  );
}

/* Stack como "onde eu usei", contada pela rolagem: cada camada é um card que
   se abre (a moldura desce, depois o conteúdo sobe) quando chega ao meio da
   tela. No desktop, os nomes das camadas ficam fixos à esquerda e o que está
   em leitura acende; clicar num nome leva ao card. No celular e no tablet, os
   cards vêm empilhados e abrem do mesmo jeito, sem precisar tocar. */
export default function Stack() {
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
      { rootMargin: '-38% 0px -38% 0px' },
    );
    /* Rolagem rápida pode pular a faixa do meio: qualquer card que entrou na
       tela já abre, mesmo sem acender. */
    const abre = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          const i = Number((e.target as HTMLElement).dataset.i);
          setAbertos((s) => (s.has(i) ? s : new Set(s).add(i)));
        }
      },
      { rootMargin: '0px 0px -20% 0px' },
    );
    blocos.current.forEach((b) => {
      if (!b) return;
      io.observe(b);
      abre.observe(b);
    });
    return () => {
      io.disconnect();
      abre.disconnect();
    };
  }, []);

  const ir = (i: number) =>
    blocos.current[i]?.scrollIntoView({ behavior: semMovimento() ? 'auto' : 'smooth', block: 'center' });

  return (
    <section id="stack" className="seam relative">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        <Reveal blur>
          <Eyebrow>Stack</Eyebrow>
          <h2 className="mb-4 max-w-[20ch] text-[clamp(32px,5vw,52px)] font-medium leading-[1.05] tracking-[-0.04em]">
            Ferramentas que uso em produção.
          </h2>
          <p className="mb-12 max-w-[52ch] text-[15px] leading-[1.65] text-dim">
            Em vez de nota, um exemplo de onde cada uma entrou de verdade. Role para abrir cada camada.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <nav aria-label="Camadas da stack" className="hidden lg:block">
            <ol className="sticky top-[22vh] space-y-1">
              {STACK.map((s, i) => {
                const on = ativo === i;
                return (
                  <li key={s.layer}>
                    <button
                      type="button"
                      aria-current={on ? 'true' : undefined}
                      onClick={() => ir(i)}
                      className="group flex w-full items-baseline gap-4 py-2 text-left"
                    >
                      <span className={`font-mono text-[11px] tabular-nums transition-colors duration-500 ${on ? 'text-accent' : 'text-mute/60'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-display text-[clamp(26px,2.6vw,36px)] font-medium leading-[1.05] tracking-[-0.04em] transition-[color,transform] duration-500 ease-[var(--ease-expo)] ${
                          on ? 'translate-x-2 text-ink' : 'text-ink/25 group-hover:text-ink/50'
                        }`}
                      >
                        {s.layer}
                      </span>
                      <span className={`ml-auto font-mono text-[11px] transition-colors duration-500 ${on ? 'text-mute' : 'text-mute/40'}`}>
                        {s.tools.length}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          <ul className="space-y-6 lg:space-y-[14vh] lg:py-[6vh]">
            {STACK.map((s, i) => {
              const on = ativo === i;
              return (
                <li
                  key={s.layer}
                  data-i={i}
                  ref={(el) => void (blocos.current[i] = el)}
                  data-aberto={abertos.has(i) ? '' : undefined}
                  className={`case-card transition-opacity duration-500 ${on ? 'opacity-100' : 'lg:opacity-40'}`}
                >
                  <article
                    className={`relative overflow-hidden rounded-2xl border bg-surface/50 p-6 transition-colors duration-500 md:p-9 ${
                      on ? 'border-accent/40' : 'border-line'
                    }`}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-accent/10 blur-3xl"
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute right-6 top-4 font-display text-[clamp(64px,9vw,112px)] font-semibold leading-none tracking-[-0.06em] text-ink/[0.05] md:right-9"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <header className="relative">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{s.tag}</p>
                      <h3 className="mt-3 font-display text-[clamp(30px,3.4vw,40px)] font-medium leading-none tracking-[-0.045em] text-ink">
                        {s.layer}
                      </h3>
                    </header>

                    <p
                      className="case-card__in relative mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-dim"
                      style={{ '--d': '0.05s' } as CSSProperties}
                    >
                      {s.intro}
                    </p>

                    <ul
                      className="case-card__in relative mt-7 grid gap-3 sm:grid-cols-2"
                      style={{ '--d': '0.14s' } as CSSProperties}
                    >
                      {s.tools.map((t) => (
                        <Tile key={t.name} t={t} />
                      ))}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
