import { useState } from 'react';
import { STACK } from '../data';
import { reveal } from './motion';
import { Eyebrow, Reveal } from './ui';

/* Stack como "onde eu usei": a camada escolhida à esquerda abre, à direita,
   cada ferramenta com um exemplo real. Sem nota, sem barra de porcentagem.
   A lista troca inteira a cada aba (key), então a entrada é uma animação CSS
   própria: o data-reveal só é observado uma vez, na montagem da página, e
   deixava as linhas novas invisíveis. */
export default function Stack() {
  const [active, setActive] = useState(0);
  const l = STACK[active];

  return (
    <section id="stack" className="seam relative">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        <Reveal blur>
          <Eyebrow>Stack</Eyebrow>
          <h2 className="mb-4 max-w-[20ch] text-[clamp(32px,5vw,52px)] font-medium leading-[1.05] tracking-[-0.04em]">
            Ferramentas que uso em produção.
          </h2>
          <p className="mb-12 max-w-[52ch] text-[15px] leading-[1.65] text-dim">
            Em vez de nota, um exemplo de onde cada uma entrou de verdade.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
          <div role="tablist" aria-label="Camadas da stack" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible">
            {STACK.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.layer}
                  type="button"
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={on}
                  aria-controls="stack-painel"
                  onClick={() => setActive(i)}
                  {...reveal(i * 0.05)}
                  className={`relative shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-left text-sm transition-colors lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-4 lg:font-display lg:text-lg lg:tracking-[-0.015em] ${
                    on ? 'border-accent text-ink lg:text-ink' : 'border-line text-mute hover:text-ink'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute -left-4 top-1/2 hidden h-6 w-0.5 -translate-y-1/2 rounded-full bg-accent transition-opacity lg:block ${
                      on ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  {s.layer}
                  <span className="ml-2 font-mono text-[11px] text-mute lg:float-right lg:mt-1.5">{s.tools.length}</span>
                </button>
              );
            })}
          </div>

          <ul id="stack-painel" role="tabpanel" aria-labelledby={`tab-${active}`} key={l.layer} className="border-t border-line">
            {l.tools.map((t, j) => (
              <li
                key={t.name}
                style={{ ['--d' as string]: `${j * 0.05}s` }}
                className="stack-in grid gap-1 border-b border-line py-5 sm:grid-cols-[180px_1fr] sm:gap-8"
              >
                <span className="font-mono text-[13px] text-accent">{t.name}</span>
                <span className="text-[15px] leading-[1.6] text-dim">{t.use}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
