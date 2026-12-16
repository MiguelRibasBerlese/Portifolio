import { useCallback, useEffect, useId, useRef, useState } from 'react';

/* Mapa de conexões: os projetos de cima alimentam a NexMint, e a NexMint
   entrega para o cliente. Estrutura do "Animated Beam" do 21st, mas o
   movimento é CSS (stroke-dashoffset) — nada de biblioteca de animação.
   Os caminhos são medidos do DOM, então o mesmo componente serve na grade
   de 3 colunas do desktop e na pilha do celular. */

const FROM = ['UmbraView', 'MintBoard', 'HubML', 'Linka'];
const TO = ['Sites', 'Sistemas', 'Automação e IA'];

type Path = { d: string; x1: number; y1: number; x2: number; y2: number; delay: number };

function NodeChip({ label, nodeRef, tone }: { label: string; nodeRef: (el: HTMLDivElement | null) => void; tone: 'in' | 'out' }) {
  return (
    <div
      ref={nodeRef}
      className={`relative z-10 rounded-full border px-4 py-2 text-center font-mono text-xs whitespace-nowrap backdrop-blur-md transition-colors duration-300 ${
        tone === 'in'
          ? 'border-line bg-surface/90 text-dim hover:border-accent/50 hover:text-ink'
          : 'border-accent/40 bg-accent/10 text-ink hover:border-accent'
      }`}
    >
      {label}
    </div>
  );
}

export default function Connections() {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const froms = useRef<(HTMLDivElement | null)[]>([]);
  const tos = useRef<(HTMLDivElement | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [paths, setPaths] = useState<Path[]>([]);

  const medir = useCallback(() => {
    const c = box.current?.getBoundingClientRect();
    const h = hub.current?.getBoundingClientRect();
    if (!c || !h) return;
    const centro = (r: DOMRect) => ({ x: r.left - c.left + r.width / 2, y: r.top - c.top + r.height / 2 });
    const hc = centro(h);
    const curva = (a: { x: number; y: number }, b: { x: number; y: number }, k: number) => {
      // Controle deslocado perpendicularmente: as linhas abrem em leque.
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      return `M ${a.x},${a.y} Q ${mx - (dy / len) * k},${my + (dx / len) * k} ${b.x},${b.y}`;
    };
    const novos: Path[] = [];
    froms.current.forEach((el, i) => {
      if (!el) return;
      const a = centro(el.getBoundingClientRect());
      const k = (i - (FROM.length - 1) / 2) * 14;
      novos.push({ d: curva(a, hc, k), x1: a.x, y1: a.y, x2: hc.x, y2: hc.y, delay: i * 0.45 });
    });
    tos.current.forEach((el, i) => {
      if (!el) return;
      const b = centro(el.getBoundingClientRect());
      const k = (i - (TO.length - 1) / 2) * 14;
      novos.push({ d: curva(hc, b, k), x1: hc.x, y1: hc.y, x2: b.x, y2: b.y, delay: 1.6 + i * 0.45 });
    });
    setSize({ w: c.width, h: c.height });
    setPaths(novos);
  }, []);

  useEffect(() => {
    medir();
    const ro = new ResizeObserver(medir);
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, [medir]);

  return (
    <div
      ref={box}
      className="flow relative mb-16 overflow-hidden rounded-3xl border border-line bg-surface/60 px-4 py-8 md:px-8 md:py-10"
    >
      <svg
        aria-hidden
        width={size.w}
        height={size.h}
        viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}
        className="pointer-events-none absolute inset-0"
        fill="none"
      >
        <defs>
          {paths.map((p, i) => (
            <linearGradient key={i} id={`${id}-g${i}`} gradientUnits="userSpaceOnUse" x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2}>
              <stop offset="0%" stopColor="#00b8aa" stopOpacity="0" />
              <stop offset="30%" stopColor="#00b8aa" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#45e3d3" stopOpacity="1" />
              <stop offset="100%" stopColor="#45e3d3" stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {paths.map((p, i) => (
          <g key={i}>
            <path d={p.d} stroke="#1e262b" strokeWidth={1.25} />
            <path
              d={p.d}
              stroke={`url(#${id}-g${i})`}
              strokeWidth={2}
              strokeLinecap="round"
              pathLength={200}
              className="beam-dash"
              style={{ ['--bd' as string]: `${p.delay}s` }}
            />
          </g>
        ))}
      </svg>

      <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-6">
        <div>
          <p className="mb-4 text-center font-mono text-[11px] uppercase tracking-[0.08em] text-mute md:text-left">
            O que já construí
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:flex-col md:items-start">
            {FROM.map((f, i) => (
              <NodeChip key={f} label={f} tone="in" nodeRef={(el) => {
                  froms.current[i] = el;
                }} />
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div
            ref={hub}
            className="relative z-10 grid size-28 place-items-center rounded-[28px] border border-accent/50 bg-canvas ring-8 ring-accent/5 md:size-32"
          >
            <span aria-hidden className="absolute inset-0 rounded-[28px] bg-[radial-gradient(closest-side,rgb(0_184_170/0.25),transparent)]" />
            <img src="/nexmint-logo.webp" alt="NexMint Labs" width={800} height={107} loading="lazy" className="relative w-[78%]" />
          </div>
        </div>

        <div>
          <p className="mb-4 text-center font-mono text-[11px] uppercase tracking-[0.08em] text-mute md:text-right">
            O que entrego para você
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:flex-col md:items-end">
            {TO.map((t, i) => (
              <NodeChip key={t} label={t} tone="out" nodeRef={(el) => {
                  tos.current[i] = el;
                }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
