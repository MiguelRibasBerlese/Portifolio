import { useState } from 'react';
import { STACK } from '../data';
import { reveal } from './motion';
import { Eyebrow, Reveal } from './ui';

/* Vitrine de skills + radar. A lista à esquerda e o radar à direita são a
   mesma informação em duas leituras: passar o mouse (ou focar) numa camada
   acende o eixo dela no gráfico e abre as ferramentas usadas. */

const R = 120;
const C = 160;

function point(i: number, n: number, v: number) {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
  return [C + Math.cos(a) * R * v, C + Math.sin(a) * R * v] as const;
}

function Radar({ active }: { active: number }) {
  const n = STACK.length;
  const poly = STACK.map((s, i) => point(i, n, s.level / 100).join(',')).join(' ');
  return (
    <svg viewBox="-40 -6 400 332" className="radar mx-auto w-full max-w-[420px]" role="img" aria-label="Radar de nível por camada da stack">
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <polygon
          key={k}
          points={STACK.map((_, i) => point(i, n, k).join(',')).join(' ')}
          fill="none"
          stroke="var(--color-line)"
          strokeWidth={1}
        />
      ))}
      {STACK.map((_, i) => {
        const [x, y] = point(i, n, 1);
        return (
          <line
            key={i}
            x1={C}
            y1={C}
            x2={x}
            y2={y}
            stroke={i === active ? 'var(--color-accent)' : 'var(--color-line)'}
            strokeWidth={1}
            className="transition-[stroke] duration-300"
          />
        );
      })}
      <polygon points={poly} className="radar__area" />
      {STACK.map((s, i) => {
        const [x, y] = point(i, n, s.level / 100);
        return (
          <circle
            key={s.layer}
            cx={x}
            cy={y}
            r={i === active ? 5 : 3}
            fill={i === active ? 'var(--color-accent-hi)' : 'var(--color-accent)'}
            className="radar__dot transition-all duration-300"
          />
        );
      })}
      {STACK.map((s, i) => {
        const [x, y] = point(i, n, 1.2);
        return (
          <text
            key={s.layer}
            x={x}
            y={y}
            textAnchor={Math.abs(x - C) < 8 ? 'middle' : x > C ? 'start' : 'end'}
            dominantBaseline="middle"
            className={`font-mono text-[9.5px] uppercase tracking-[0.08em] transition-[fill] duration-300 ${
              i === active ? 'fill-accent' : 'fill-mute'
            }`}
          >
            {s.short}
          </text>
        );
      })}
    </svg>
  );
}

export default function Stack() {
  const [active, setActive] = useState(0);
  const s = STACK[active];

  return (
    <section id="stack" className="seam relative">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        <Reveal blur>
          <Eyebrow>Stack</Eyebrow>
          <h2 className="mb-4 max-w-[20ch] text-[clamp(32px,5vw,52px)] font-medium leading-[1.05] tracking-[-0.04em]">
            Ferramentas que uso em produção.
          </h2>
          <p className="mb-12 max-w-[52ch] text-[15px] leading-[1.65] text-dim">
            O nível é o quanto cada camada já foi para produção nos meus projetos, não um teste de múltipla escolha.
          </p>
        </Reveal>

        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <ul>
            {STACK.map((l, i) => {
              const on = i === active;
              return (
                <li key={l.layer} {...reveal(i * 0.06)}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    className={`skill group relative w-full rounded-xl px-4 py-4 text-left transition-colors duration-300 ${
                      on ? 'bg-surface-hi' : 'hover:bg-surface'
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full bg-accent transition-opacity duration-300 ${
                        on ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <span className="flex items-center gap-4">
                      <span
                        className={`flex-1 font-display text-lg font-medium tracking-[-0.015em] transition-colors ${
                          on ? 'text-ink' : 'text-dim'
                        }`}
                      >
                        {l.layer}
                      </span>
                      <span className="h-1 w-24 overflow-hidden rounded-full bg-line md:w-32">
                        <span
                          className="block h-full origin-left rounded-full bg-accent transition-transform duration-700 ease-out"
                          style={{ transform: `scaleX(${on ? l.level / 100 : 0})` }}
                        />
                      </span>
                      <span
                        className={`w-9 text-right font-mono text-[12px] tabular-nums transition-opacity ${
                          on ? 'text-ink opacity-100' : 'opacity-0'
                        }`}
                      >
                        {l.level}
                      </span>
                    </span>
                    <span
                      className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                        on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <span className="flex flex-wrap gap-1.5 overflow-hidden">
                        {l.items.map((item) => (
                          <span
                            key={item}
                            className="mt-3 rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-[12px] text-dim"
                          >
                            {item}
                          </span>
                        ))}
                      </span>
                    </span>
                  </button>
                  {i < STACK.length - 1 && <span aria-hidden className="mx-4 block h-px bg-line/70" />}
                </li>
              );
            })}
          </ul>

          <Reveal delay={0.15}>
            <div className="rounded-3xl border border-line bg-surface/60 p-6 md:p-8">
              <Radar active={active} />
              <p className="mt-4 text-center text-sm text-dim">
                <span className="text-ink">{s.layer}</span> · {s.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
