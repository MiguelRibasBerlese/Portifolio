import { useCallback, useEffect, useRef, useState } from 'react';
import { SERVICES } from '../data';

/* Esquema da oferta: o que já foi provado (esquerda) entra na NexMint
   (centro), e sai como o que o cliente recebe (direita). Linhas em cotovelo,
   finas, medidas do DOM e desenhadas uma única vez quando a seção entra na
   tela. Nada fica piscando: parece planta técnica, não vitrine de efeitos. */

const BASE = [
  { name: 'UmbraView', proof: '1º de 15 no NASA Space Apps' },
  { name: 'MintBoard', proof: 'SaaS próprio com Stripe e IA' },
  { name: 'HubML', proof: '960 produtos publicados' },
  { name: 'Linka', proof: 'Sites e automações para clientes' },
];

type Seg = { d: string; len: number; dots: [number, number][] };

export default function Connections() {
  const box = useRef<HTMLDivElement>(null);
  const core = useRef<HTMLDivElement>(null);
  const ins = useRef<(HTMLLIElement | null)[]>([]);
  const outs = useRef<(HTMLLIElement | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [segs, setSegs] = useState<Seg[]>([]);
  const [on, setOn] = useState(false);

  const medir = useCallback(() => {
    const c = box.current?.getBoundingClientRect();
    const k = core.current?.getBoundingClientRect();
    if (!c || !k || window.innerWidth < 1024) {
      setSegs([]);
      return;
    }
    const cy = k.top - c.top + k.height / 2;
    const kl = k.left - c.left;
    const kr = k.right - c.left;
    const novos: Seg[] = [];
    ins.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = r.right - c.left + 12;
      const y = r.top - c.top + r.height / 2;
      const bus = x + (kl - x) / 2;
      novos.push({
        d: `M ${x},${y} H ${bus} V ${cy} H ${kl}`,
        len: Math.abs(bus - x) + Math.abs(cy - y) + Math.abs(kl - bus),
        dots: [[x, y]],
      });
    });
    outs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = r.left - c.left - 14;
      const y = r.top - c.top + r.height / 2;
      const bus = kr + (x - kr) / 2;
      novos.push({
        d: `M ${kr},${cy} H ${bus} V ${y} H ${x}`,
        len: Math.abs(bus - kr) + Math.abs(y - cy) + Math.abs(x - bus),
        dots: [[x, y]],
      });
    });
    novos.push({ d: '', len: 0, dots: [[kl, cy], [kr, cy]] });
    setSize({ w: c.width, h: c.height });
    setSegs(novos);
  }, []);

  useEffect(() => {
    medir();
    const ro = new ResizeObserver(medir);
    if (box.current) ro.observe(box.current);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    if (box.current) io.observe(box.current);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [medir]);

  const col = 'font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute';

  return (
    <div
      ref={box}
      className={`schema relative mb-16 grid gap-10 rounded-2xl border border-line bg-surface/40 p-6 md:p-10 lg:grid-cols-[1fr_minmax(260px,300px)_1fr] lg:gap-[clamp(48px,6vw,96px)] lg:items-center ${on ? 'is-on' : ''}`}
    >
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10 rounded-2xl opacity-40" />

      {segs.length > 0 && (
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden lg:block"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
        >
          {segs.map((s, i) =>
            s.d ? (
              <path
                key={i}
                d={s.d}
                fill="none"
                stroke="rgb(0 184 170 / 0.55)"
                strokeWidth={1}
                className="schema__line"
                style={{ strokeDasharray: s.len, strokeDashoffset: s.len, ['--d' as string]: `${0.15 + i * 0.08}s` }}
              />
            ) : null,
          )}
          {segs.flatMap((s, i) =>
            s.dots.map(([x, y], j) => (
              <rect
                key={`${i}-${j}`}
                x={x - 2.5}
                y={y - 2.5}
                width={5}
                height={5}
                fill="#06080a"
                stroke="#00b8aa"
                strokeWidth={1}
                className="schema__dot"
              />
            )),
          )}
        </svg>
      )}

      <div>
        <p className={`${col} mb-4`}>Base comprovada</p>
        <ul className="divide-y divide-line border-y border-line">
          {BASE.map((b, i) => (
            <li key={b.name} ref={(el) => void (ins.current[i] = el)} className="py-3.5">
              <p className="font-display text-[17px] font-medium tracking-[-0.015em] text-ink">{b.name}</p>
              <p className="text-[13px] leading-snug text-mute">{b.proof}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="schema__step relative" aria-hidden />

      <div
        ref={core}
        className="relative rounded-xl border border-accent/40 bg-canvas p-6 lg:col-start-2 lg:row-start-1"
      >
        <span aria-hidden className="absolute left-0 top-0 h-px w-12 bg-accent" />
        <img src="/nexmint-logo.webp" alt="NexMint Labs" width={800} height={107} loading="lazy" className="h-5 w-auto" />
        <p className="mt-5 font-display text-[22px] font-medium leading-[1.15] tracking-[-0.025em] text-ink">
          Sites, sistemas e automação sob medida
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">A partir de</dt>
            <dd className="mt-1 font-display text-lg font-medium text-ink">R$ 1.500</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Resposta</dt>
            <dd className="mt-1 font-display text-lg font-medium text-ink">1 dia útil</dd>
          </div>
        </dl>
      </div>

      <div className="schema__step relative" aria-hidden />

      <div className="lg:col-start-3 lg:row-start-1">
        <p className={`${col} mb-4`}>O que você recebe</p>
        <ul className="divide-y divide-line border-y border-line">
          {SERVICES.map((s, i) => (
            <li key={s.title} ref={(el) => void (outs.current[i] = el)} className="py-4">
              <p className="font-display text-[17px] font-medium tracking-[-0.015em] text-ink">{s.title}</p>
              <p className="mt-1 text-[13.5px] leading-[1.55] text-dim">{s.text}</p>
              <p className="mt-2 font-mono text-[11px] text-mute">{s.tag.replace(/ · /g, ', ')}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
