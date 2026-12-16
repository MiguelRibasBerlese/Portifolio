import { useCallback, useEffect, useRef, useState } from 'react';
import { CASES } from '../data';
import { semMovimento } from './motion';
import Hackathon from './Hackathon';
import { Counter, Eyebrow, Reveal, SplitWords } from './ui';

function Row({ label, children }: { label: string; children: string }) {
  return (
    <div className="grid gap-1.5 py-4 sm:grid-cols-[118px_1fr] sm:gap-6">
      <dt className="pt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute">{label}</dt>
      <dd className="text-[15px] leading-[1.7] text-dim">{children}</dd>
    </div>
  );
}

const SLOTS = 8;
const STEP = (Math.PI * 2) / SLOTS;
const HOLD = 2600;
const SPIN = 750;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* Rolo de produtos: cartões só com tipografia giram numa elipse à esquerda;
   o que chega na frente é descrito à direita. A posição de cada cartão é
   escrita direto no style a cada quadro (cos/sen do ângulo), sem re-render
   do React durante o giro. Para sozinho em hover, foco e fora da tela. */
function ProductReel() {
  const N = CASES.length;
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const rot = useRef(0);
  const anim = useRef(0);
  const paused = useRef(false);
  const [active, setActive] = useState(0);

  const frontOf = (r: number) => ((Math.round(-r / STEP) % SLOTS) + SLOTS) % SLOTS;

  const layout = useCallback(() => {
    const el = stage.current;
    if (!el) return;
    const W = el.clientWidth;
    const H = el.clientHeight;
    const wide = W > 560;
    const cx = W * (wide ? 0.06 : 0.1);
    const rx = W * (wide ? 0.58 : 0.56);
    const ry = H * 0.4;
    const cw = wide ? 160 : 118;
    const ch = cw * 1.3;
    cards.current.forEach((c, k) => {
      if (!c) return;
      const a = k * STEP + rot.current;
      const cos = Math.cos(a);
      const t = (cos + 1) / 2;
      const s = 0.42 + 0.58 * t;
      c.style.width = `${cw}px`;
      c.style.height = `${ch}px`;
      c.style.transform = `translate(${cx + cos * rx - cw / 2}px, ${H / 2 + Math.sin(a) * ry - ch / 2}px) scale(${s})`;
      c.style.zIndex = String(Math.round(s * 1000));
      c.style.opacity = String(0.25 + 0.75 * t);
    });
  }, []);

  const spinTo = useCallback(
    (target: number, ms = SPIN) => {
      cancelAnimationFrame(anim.current);
      const from = rot.current;
      if (ms <= 0 || semMovimento()) {
        rot.current = target;
        layout();
        setActive(frontOf(target) % N);
        return;
      }
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - t0) / ms, 1);
        rot.current = from + (target - from) * ease(p);
        layout();
        if (p < 1) anim.current = requestAnimationFrame(tick);
        else setActive(frontOf(target) % N);
      };
      anim.current = requestAnimationFrame(tick);
    },
    [layout, N],
  );

  const go = useCallback(
    (dir: number) => {
      const base = Math.round(rot.current / STEP) * STEP;
      spinTo(base - dir * STEP);
    },
    [spinTo],
  );

  /** Leva o produto `p` pra frente pelo caminho mais curto. */
  const pick = (p: number) => {
    const now = frontOf(rot.current);
    let best = 0;
    let bestD = Infinity;
    for (let k = p; k < SLOTS; k += N) {
      let d = k - now;
      if (d > SLOTS / 2) d -= SLOTS;
      if (d < -SLOTS / 2) d += SLOTS;
      if (Math.abs(d) < Math.abs(bestD)) {
        bestD = d;
        best = d;
      }
    }
    const base = Math.round(rot.current / STEP) * STEP;
    spinTo(base - best * STEP, SPIN + Math.abs(best) * 120);
  };

  useEffect(() => {
    layout();
    const ro = new ResizeObserver(layout);
    if (stage.current) ro.observe(stage.current);
    let visivel = false;
    const io = new IntersectionObserver(([e]) => (visivel = e.isIntersecting), { threshold: 0.3 });
    if (stage.current) io.observe(stage.current);
    const timer = semMovimento()
      ? 0
      : window.setInterval(() => {
          if (visivel && !paused.current && document.visibilityState === 'visible') go(1);
        }, HOLD);
    return () => {
      ro.disconnect();
      io.disconnect();
      clearInterval(timer);
      cancelAnimationFrame(anim.current);
    };
  }, [layout, go]);

  const c = CASES[active];

  return (
    <div
      className="grid overflow-hidden rounded-3xl border border-line bg-surface/60 lg:grid-cols-[1fr_1.05fr]"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div
        ref={stage}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Produtos"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            go(1);
          }
          if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            go(-1);
          }
        }}
        className="reel relative h-[380px] overflow-hidden border-b border-line outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent lg:h-[640px] lg:border-b-0 lg:border-r"
      >
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
        {Array.from({ length: SLOTS }, (_, k) => {
          const p = CASES[k % N];
          const front = k % N === active;
          return (
            <button
              key={k}
              ref={(el) => void (cards.current[k] = el)}
              type="button"
              tabIndex={-1}
              aria-hidden={k >= N || undefined}
              aria-label={k < N ? `Ver ${p.name}` : undefined}
              onClick={() => pick(k % N)}
              className={`reel__card absolute left-0 top-0 flex origin-center flex-col justify-between rounded-2xl border p-4 text-left shadow-[0_24px_48px_-20px_rgb(0_0_0/0.8)] transition-colors duration-500 ${
                front ? 'border-accent/60 bg-accent text-canvas' : 'border-line bg-surface-hi text-ink'
              }`}
            >
              <span className={`font-mono text-[9.5px] uppercase tracking-[0.14em] ${front ? 'text-canvas/70' : 'text-mute'}`}>
                {p.kind}
              </span>
              <span>
                <span className="block break-words font-display text-[19px] font-semibold leading-[0.95] tracking-[-0.03em] md:text-[21px]">
                  {p.name.split(' ')[0]}
                </span>
                <span className={`mt-2 block text-[11px] leading-snug ${front ? 'text-canvas/75' : 'text-dim'}`}>
                  {p.figure.k}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col p-6 md:p-10" aria-live="polite">
        <div role="tablist" aria-label="Escolher produto" className="flex flex-wrap gap-2">
          {CASES.map((p, n) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={n === active}
              onClick={() => pick(n)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                n === active ? 'border-accent bg-accent/10 text-accent' : 'border-line text-mute hover:text-ink'
              }`}
            >
              {p.name.split(' ')[0]}
            </button>
          ))}
        </div>

        <div key={c.id} data-reveal="load" id={`projeto-${c.id}`} className="mt-8 flex flex-1 flex-col">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{c.status}</p>
          <h3 className="mt-3 font-display text-[clamp(32px,3.6vw,46px)] font-medium leading-none tracking-[-0.04em] text-ink">
            {c.name}
          </h3>
          <p className="mt-3 max-w-[36ch] text-[17px] leading-[1.45] text-dim">{c.headline}</p>

          <div className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-1 border-t border-line pt-5">
            {c.figure.count ? (
              <Counter
                to={c.figure.count}
                className="font-display text-[clamp(36px,4vw,50px)] font-medium leading-[0.9] tracking-[-0.045em] text-ink"
              />
            ) : (
              <span className="font-display text-[clamp(30px,3.4vw,42px)] font-medium leading-[0.9] tracking-[-0.04em] text-ink">
                {c.figure.k}
              </span>
            )}
            <span className="max-w-[26ch] pb-1 text-[13px] leading-snug text-mute">{c.figure.v}</span>
          </div>

          <dl className="mt-5 divide-y divide-line/70 border-t border-line">
            <Row label="Problema">{c.problem}</Row>
            <Row label="O que eu fiz">{c.role}</Row>
            <Row label="Resultado">{c.result}</Row>
          </dl>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-line pt-5">
            <p className="font-mono text-[12px] leading-relaxed text-mute">
              <span className="sr-only">Tecnologias: </span>
              {c.stack.join('  /  ')}
            </p>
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
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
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
            Clique num produto ou deixe o rolo girar. Cada um mostra o problema, o que eu fiz e o que mudou depois.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-4">
        <Reveal>
          <ProductReel />
        </Reveal>
        <Hackathon />
      </div>
    </section>
  );
}
