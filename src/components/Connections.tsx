import { useEffect, useRef } from 'react';
import { SERVICES } from '../data';
import { semMovimento } from './motion';
import { Reveal } from './ui';

/* Esquema da oferta no estilo do Gateway Flow (mengto): curvas pontilhadas saem de
   cada prova à esquerda e convergem na NexMint, no centro; do centro saem para o que
   o cliente recebe, à direita. Partículas correm pelas curvas: entram pela esquerda,
   passam pelo centro e chegam à direita. Sem card: o centro é só tipografia, como
   as outras seções. Canvas com as posições medidas do DOM; o desenho só roda com a
   seção na tela e fica parado com movimento reduzido. No celular vira lista. */

const BASE = [
  { name: 'UmbraView', proof: '1º de 15 no NASA Space Apps' },
  { name: 'MintBoard', proof: 'SaaS próprio com Stripe e IA' },
  { name: 'HubML', proof: '960 produtos publicados' },
  { name: 'Linka', proof: 'Sites e automações para clientes' },
];

type P = { x: number; y: number };
type Curva = { p0: P; p1: P; p2: P; p3: P; forte: boolean; ponta?: P; parts: { t: number; v: number }[] };

const bez = (t: number, c: Curva): P => {
  const u = 1 - t;
  return {
    x: u ** 3 * c.p0.x + 3 * u ** 2 * t * c.p1.x + 3 * u * t ** 2 * c.p2.x + t ** 3 * c.p3.x,
    y: u ** 3 * c.p0.y + 3 * u ** 2 * t * c.p1.y + 3 * u * t ** 2 * c.p2.y + t ** 3 * c.p3.y,
  };
};

export default function Connections() {
  const box = useRef<HTMLDivElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const core = useRef<HTMLDivElement>(null);
  const ins = useRef<(HTMLLIElement | null)[]>([]);
  const outs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const el = box.current;
    const cv = tela.current;
    const ctx = cv?.getContext('2d');
    if (!el || !cv || !ctx) return;
    const parado = semMovimento();
    let curvas: Curva[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visivel = false;
    let entrada = 0; // 0 → 1: as curvas se desenham na primeira vez que a seção aparece

    const medir = () => {
      const c = el.getBoundingClientRect();
      const k = core.current?.getBoundingClientRect();
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = c.width;
      h = c.height;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      curvas = [];
      if (!k || innerWidth < 1024) return;
      const cy = k.top - c.top + k.height / 2;
      const kl = k.left - c.left - 18;
      const kr = k.right - c.left + 18;
      const parts = (n: number, base: number) =>
        Array.from({ length: n }, () => ({ t: Math.random(), v: base + Math.random() * base }));

      // Curvas de fundo: vêm das bordas e convergem no centro, como no original.
      for (let i = 0; i < 26; i++) {
        const esq = i % 2 === 0;
        const y0 = (i / 26) * h * 1.3 - h * 0.15;
        const x0 = esq ? 0 : w;
        const x3 = esq ? kl : kr;
        curvas.push({
          p0: { x: x0, y: y0 },
          p1: { x: x0 + (x3 - x0) * 0.45, y: y0 },
          p2: { x: x0 + (x3 - x0) * 0.8, y: cy },
          p3: { x: x3, y: cy },
          forte: false,
          parts: parts(1, 0.05),
        });
      }
      // Curvas de cada item: provas → centro, centro → entregas.
      ins.current.forEach((li) => {
        if (!li) return;
        const r = li.getBoundingClientRect();
        const p0 = { x: r.right - c.left + 10, y: r.top - c.top + r.height / 2 };
        curvas.push({
          p0,
          p1: { x: p0.x + (kl - p0.x) * 0.5, y: p0.y },
          p2: { x: p0.x + (kl - p0.x) * 0.55, y: cy },
          p3: { x: kl, y: cy },
          forte: true,
          ponta: p0,
          parts: parts(2, 0.12),
        });
      });
      outs.current.forEach((li) => {
        if (!li) return;
        const r = li.getBoundingClientRect();
        const p3 = { x: r.left - c.left - 12, y: r.top - c.top + r.height / 2 };
        curvas.push({
          p0: { x: kr, y: cy },
          p1: { x: kr + (p3.x - kr) * 0.45, y: cy },
          p2: { x: kr + (p3.x - kr) * 0.5, y: p3.y },
          p3,
          forte: true,
          ponta: p3,
          parts: parts(2, 0.12),
        });
      });
    };

    const desenhar = (dt: number) => {
      ctx.clearRect(0, 0, w, h);
      if (!curvas.length) return;
      entrada = parado ? 1 : Math.min(1, entrada + dt * 0.7);
      for (const c of curvas) {
        // Traço pontilhado revelado da origem ao destino durante a entrada.
        ctx.save();
        ctx.beginPath();
        const passos = 40;
        const ate = Math.ceil(passos * entrada);
        for (let s = 0; s <= ate; s++) {
          const p = bez(Math.min(1, s / passos), c);
          if (s === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.setLineDash(c.forte ? [2, 4] : [1, 5]);
        ctx.lineWidth = c.forte ? 1.2 : 1;
        ctx.strokeStyle = c.forte ? 'rgba(43, 196, 176, 0.55)' : 'rgba(163, 174, 172, 0.22)';
        ctx.stroke();
        ctx.restore();

        if (entrada < 1) continue;
        for (const p of c.parts) {
          if (!parado) p.t += p.v * dt;
          if (p.t > 1) p.t -= 1;
          const q = bez(p.t, c);
          const tam = c.forte ? 3 : 2;
          ctx.fillStyle = c.forte ? 'rgba(159, 235, 221, 0.95)' : 'rgba(242, 244, 243, 0.45)';
          ctx.fillRect(q.x - tam / 2, q.y - tam / 2, tam, tam);
        }
      }
      // Pontas dos itens: quadradinhos como no diagrama anterior.
      for (const c of curvas) {
        const ponta = c.ponta;
        if (!ponta) continue;
        ctx.fillStyle = '#07090a';
        ctx.strokeStyle = '#2bc4b0';
        ctx.lineWidth = 1;
        ctx.fillRect(ponta.x - 2.5, ponta.y - 2.5, 5, 5);
        ctx.strokeRect(ponta.x - 2.5, ponta.y - 2.5, 5, 5);
      }
    };

    let ultimo = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - ultimo) / 1000);
      ultimo = t;
      desenhar(dt);
      raf = visivel && !parado ? requestAnimationFrame(tick) : 0;
    };
    const acordar = () => {
      if (raf) return;
      ultimo = performance.now();
      raf = requestAnimationFrame(tick);
    };

    medir();
    const ro = new ResizeObserver(() => {
      medir();
      desenhar(0);
    });
    ro.observe(el);
    const io = new IntersectionObserver(
      ([e]) => {
        visivel = e.isIntersecting;
        if (visivel) acordar();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const col = 'font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute';

  return (
    <div
      ref={box}
      className="relative mb-16 grid gap-12 py-4 lg:grid-cols-[1fr_minmax(240px,280px)_1fr] lg:items-center lg:gap-[clamp(64px,8vw,128px)] lg:py-10"
    >
      <canvas ref={tela} aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block" />

      <Reveal className="relative">
        <p className={`${col} mb-4`}>Base comprovada</p>
        <ul className="divide-y divide-line border-y border-line">
          {BASE.map((b, i) => (
            <li key={b.name} ref={(el) => void (ins.current[i] = el)} className="py-3.5">
              <p className="font-display text-[17px] font-medium tracking-[-0.015em] text-ink">{b.name}</p>
              <p className="text-[13px] leading-snug text-mute">{b.proof}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.15} className="relative lg:col-start-2 lg:row-start-1">
        <div ref={core} className="relative text-center">
          <span aria-hidden className="absolute left-1/2 top-1/2 -z-10 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_184_170/0.22),transparent)] blur-xl" />
          <img src="/nexmint-logo.webp" alt="NexMint Labs" width={800} height={107} loading="lazy" className="mx-auto h-5 w-auto" />
          <p className="mx-auto mt-5 max-w-[16ch] font-display text-[24px] font-medium leading-[1.12] tracking-[-0.03em] text-ink">
            Sites, sistemas e automação sob medida
          </p>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
            A partir de <span className="text-accent">R$ 1.500</span> · resposta em 1 dia útil
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.3} className="relative lg:col-start-3 lg:row-start-1">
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
      </Reveal>
    </div>
  );
}
