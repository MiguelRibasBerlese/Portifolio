import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/* Roda de trabalhos, adaptada do "works-wheel" (Crafter UI, 21st.dev): as
   fotos ficam num anel em volta do título e, ao rolar ou arrastar, o anel vira
   um tambor 3D que passa uma foto por vez. Clicar na foto da frente abre ela.
   Mouse: rolar ou arrastar na vertical. Toque: arrastar na horizontal, para a
   rolagem da página continuar livre. */

export type WheelItem = { src: string; title: string; alt: string };

const CARD_H = 0.38; // altura do card em fração da altura da roda
const CARD_W = 0.34; // teto da largura em fração da largura (0.5 no celular)
const ASPECT = 1.45;
const STEP = 40; // graus entre cards no tambor
const DRUM = 2.22;
const DEPTH = 2.7;
const RING = 1.14;
const BOW = 1.82;
const TITLE = 0.124;
const SHOWN = 1.6; // quantos cards de cada lado ficam visíveis no tambor
const WHEEL_PX = 700;
const DRAG_PX = 420;
const SNAP_MS = 140;
const EASE = 0.12;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const bowAt = (deg: number, r: number) => -r * (1 - Math.cos((deg * Math.PI) / 180));

function place(ring: number, drum: number, ringR: number, drumR: number, bow: number, n: number) {
  return `translateX(${n * bowAt(drum, bow)}px) rotateZ(${(1 - n) * ring}deg) translateY(${-(1 - n) * ringR}px) rotateX(${n * drum}deg) translateZ(${n * drumR}px)`;
}

type Props = {
  items: WheelItem[];
  label: string;
  onOpen: (i: number) => void;
  className?: string;
};

export default function WorksWheel({ items, label, onOpen, className = '' }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const drumRef = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const pos = useRef(0); // posição desenhada
  const goal = useRef(0); // posição pedida (0 = anel, 1..n = card)
  const snap = useRef(0);
  const drag = useRef<{ x: number; y: number; touch: boolean; moved: number } | null>(null);
  const kickRef = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [still, setStill] = useState(false);
  const n = items.length;
  const last = Math.max(n - 1, 0);

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setStill(mq.matches);
    read();
    mq.addEventListener('change', read);
    return () => mq.removeEventListener('change', read);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const read = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const m = useMemo(() => {
    const { w, h } = size;
    const cardW = Math.min(h * CARD_H * ASPECT, w * (w < 640 ? 0.5 : CARD_W));
    const cardH = cardW / ASPECT;
    const ringR = cardH * RING;
    const ringScale = n ? clamp(((2 * Math.PI * ringR) / n) * 0.82 / (cardW || 1), 0.16, 0.62) : 1;
    return { cardW, cardH, ringR, ringScale, drumR: cardH * DRUM, bow: cardH * BOW, depth: cardH * DEPTH, title: Math.max(cardH * TITLE, 15) };
  }, [size, n]);

  // Desenha só quando falta chegar no alvo; parado, não gasta quadro.
  useEffect(() => {
    if (!size.h) return;
    let raf = 0;
    const draw = () => {
      const diff = goal.current - pos.current;
      if (Math.abs(diff) < 5e-4) pos.current = goal.current;
      else pos.current += diff * (still ? 1 : EASE);
      const s = pos.current;
      const open = clamp(s, 0, 1);
      const at = Math.max(0, s - 1);
      if (drumRef.current) drumRef.current.style.transform = `translateZ(${-open * m.drumR}px)`;
      for (let i = 0; i < n; i++) {
        const off = i - at;
        const el = cards.current[i];
        if (!el) continue;
        el.style.transform = place(off * (360 / n), off * STEP, m.ringR, m.drumR, m.bow, open);
        el.style.opacity = open > 0.5 && Math.abs(off) > SHOWN ? '0' : '1';
        el.style.pointerEvents = open > 0.5 && Math.abs(off) > SHOWN ? 'none' : 'auto';
        el.style.zIndex = String(Math.round(100 - Math.abs(off) * 2));
        const face = el.firstElementChild as HTMLElement | null;
        if (face) face.style.transform = `scale(${lerp(m.ringScale, 1, open)})`;
      }
      if (labelRef.current) labelRef.current.style.opacity = String(1 - open);
      if (titleRef.current) titleRef.current.style.opacity = String(open);
      const idx = clamp(Math.round(at), 0, last);
      setActive((a) => (a === idx ? a : idx));
      setIsOpen(open > 0.5);
      raf = pos.current === goal.current ? 0 : requestAnimationFrame(draw);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    kickRef.current = kick;
    draw();
    return () => {
      cancelAnimationFrame(raf);
      kickRef.current = () => {};
    };
  }, [m, size.h, n, last, still]);

  const go = useCallback(
    (v: number) => {
      goal.current = clamp(v, 0, last + 1);
      kickRef.current();
    },
    [last],
  );

  // Roda do mouse: só prende a rolagem enquanto ainda há card para passar.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const next = goal.current + e.deltaY / WHEEL_PX;
      if (next > 0 && next < last + 1) e.preventDefault();
      else return;
      go(next);
      clearTimeout(snap.current);
      snap.current = window.setTimeout(() => go(Math.round(goal.current)), SNAP_MS);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      clearTimeout(snap.current);
    };
  }, [go, last]);

  const click = (i: number) => {
    if (drag.current && drag.current.moved > 6) return;
    if (goal.current >= 0.5 && Math.round(goal.current) - 1 === i) onOpen(i);
    else go(i + 1);
  };

  const cur = items[active];

  return (
    <div className={`relative h-full w-full select-none overflow-hidden ${className}`}>
      <div
        ref={stage}
        tabIndex={0}
        role="region"
        aria-roledescription="carrossel"
        aria-label={`${label}. Use as setas para cima e para baixo.`}
        className="absolute inset-0 cursor-grab touch-pan-y outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent active:cursor-grabbing"
        style={{ perspective: `${m.depth}px` }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, y: e.clientY, touch: e.pointerType !== 'mouse', moved: 0 };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const delta = d.touch ? d.x - e.clientX : d.y - e.clientY;
          d.moved += Math.abs(delta);
          if (d.moved > 6 && !e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
          go(goal.current + delta / (d.touch ? DRAG_PX * 0.6 : DRAG_PX));
          d.x = e.clientX;
          d.y = e.clientY;
        }}
        onPointerUp={() => {
          if (goal.current > 1) go(Math.round(goal.current));
          else if (goal.current > 0) go(goal.current > 0.5 ? 1 : 0);
          // Deixa o click ler o `moved` antes de limpar.
          setTimeout(() => (drag.current = null), 0);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') go(Math.round(goal.current) + 1);
          else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') go(Math.round(goal.current) - 1);
          else if (e.key === 'Enter' && goal.current >= 1) onOpen(Math.round(goal.current) - 1);
          else return;
          e.preventDefault();
        }}
      >
        <div ref={drumRef} className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]">
          {items.map((it, i) => (
            <button
              key={it.src}
              type="button"
              tabIndex={-1}
              ref={(el) => {
                cards.current[i] = el;
              }}
              onClick={() => click(i)}
              aria-label={`${it.title}: ${active === i ? 'ampliar' : 'mostrar'}`}
              className="group absolute [backface-visibility:hidden]"
              style={{ width: m.cardW, height: m.cardH, marginLeft: -m.cardW / 2, marginTop: -m.cardH / 2 }}
            >
              <span className="relative block size-full overflow-hidden rounded-xl border border-line bg-canvas shadow-[0_18px_40px_-18px_rgb(0_0_0/0.9)]">
                <img src={it.src} alt={it.alt} draggable={false} loading="lazy" decoding="async" className="size-full object-cover object-top" />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 flex translate-y-1 items-center gap-1 rounded-full bg-canvas/80 px-2.5 py-1 font-mono text-[10.5px] text-ink opacity-0 backdrop-blur-sm transition group-hover:translate-y-0 group-hover:opacity-100">
                  <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                    <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Ampliar
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        ref={labelRef}
        className="pointer-events-none absolute inset-0 grid place-items-center text-center font-display font-medium tracking-[-0.03em] text-ink"
        style={{ fontSize: m.title }}
      >
        {label}
      </div>
      <div
        ref={titleRef}
        aria-live="polite"
        className="pointer-events-none absolute left-[5%] top-4 font-display font-medium tracking-[-0.02em] text-ink opacity-0 sm:top-1/2 sm:-translate-y-1/2"
        style={{ fontSize: m.title * 0.9 }}
      >
        <span className="block font-mono text-[11px] font-normal tracking-normal text-accent">
          {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <span className="block max-w-[11ch]">{cur?.title}</span>
      </div>

      <ol className="absolute right-4 top-4 z-[200] hidden text-right font-mono text-[11px] leading-[1.9] text-mute md:block">
        {items.map((it, i) => (
          <li key={it.src}>
            <button
              type="button"
              onClick={() => go(i + 1)}
              className={`cursor-pointer transition-colors hover:text-ink ${isOpen && i === active ? 'text-accent' : ''}`}
            >
              {it.title}
            </button>
          </li>
        ))}
      </ol>

      <div className="absolute inset-x-0 bottom-3 z-[200] flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => go(Math.round(goal.current) - 1)}
          aria-label="Foto anterior"
          className="grid size-9 place-items-center rounded-full border border-line bg-canvas/70 text-dim backdrop-blur transition-colors hover:border-accent hover:text-accent"
        >
          ↑
        </button>
        <span className="rounded-full bg-canvas/70 px-3 py-1 font-mono text-[11px] text-mute backdrop-blur">
          <span className="sm:hidden">arraste para o lado</span>
          <span className="hidden sm:inline">role, arraste ou use as setas</span>
        </span>
        <button
          type="button"
          onClick={() => go(Math.round(goal.current) + 1)}
          aria-label="Próxima foto"
          className="grid size-9 place-items-center rounded-full border border-line bg-canvas/70 text-dim backdrop-blur transition-colors hover:border-accent hover:text-accent"
        >
          ↓
        </button>
      </div>
    </div>
  );
}
