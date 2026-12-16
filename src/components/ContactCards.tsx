import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { IconBrandGithub, IconBrandInstagram, IconBrandLinkedin, IconBrandWhatsapp } from '@tabler/icons-react';
import { LINKS, WA_ORCAMENTO } from '../data';

/* Cartões de contato: um botão que copia o e-mail e uma fileira de ícones.
   Passar o mouse (ou focar) num ícone abre um cartão acima dele; trocar de
   ícone desliza o cartão na direção do movimento. No toque, o ícone é só um
   link: nada fica escondido atrás de hover. */

const EMAIL = LINKS.email.replace('mailto:', '');
const GH_USER = 'MiguelRibasBerlese';

type Day = { level: number };

function GithubCard() {
  const [days, setDays] = useState<Day[] | null>(null);
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    let vivo = true;
    fetch(`https://github-contributions-api.jogruber.de/v4/${GH_USER}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { total: { lastYear: number }; contributions: Day[] }) => {
        if (!vivo) return;
        setDays(d.contributions.slice(-26 * 7));
        setTotal(d.total.lastYear);
      })
      .catch(() => undefined);
    return () => {
      vivo = false;
    };
  }, []);

  const tons = ['bg-ink/10', 'bg-accent/25', 'bg-accent/45', 'bg-accent/70', 'bg-accent'];

  return (
    <div className="w-[min(340px,86vw)] p-3.5">
      <Head img="/miguel.webp" title={GH_USER} sub={total === null ? 'Código aberto no GitHub' : `${total} contribuições no último ano`} />
      {days && (
        <div className="mt-3 grid grid-flow-col grid-rows-7 gap-[3px]">
          {days.map((d, i) => (
            <span key={i} className={`size-[7px] rounded-[2px] ${tons[d.level] ?? tons[0]}`} />
          ))}
        </div>
      )}
    </div>
  );
}

function Head({ img, title, sub, contain }: { img: string; title: string; sub: string; contain?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src={img}
        alt=""
        width={40}
        height={40}
        loading="lazy"
        className={`size-10 shrink-0 rounded-full bg-canvas ${contain ? 'object-contain p-1.5' : 'object-cover'}`}
      />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-ink">{title}</p>
        <p className="truncate text-[12.5px] text-mute">{sub}</p>
      </div>
    </div>
  );
}

const ITEMS: { label: string; href: string; icon: ReactNode; card: ReactNode }[] = [
  { label: 'GitHub', href: LINKS.github, icon: <IconBrandGithub size={22} stroke={1.6} />, card: <GithubCard /> },
  {
    label: 'LinkedIn',
    href: LINKS.linkedin,
    icon: <IconBrandLinkedin size={22} stroke={1.6} />,
    card: (
      <div className="w-[min(300px,86vw)] p-3.5">
        <Head img="/miguel.webp" title="Miguel Ribas Berlese" sub="Full stack · co-fundador da NexMint" />
        <p className="mt-3 text-[12.5px] leading-snug text-dim">Aberto a estágio e júnior. Trajetória completa e recomendações.</p>
      </div>
    ),
  },
  {
    label: 'Instagram',
    href: LINKS.instagram,
    icon: <IconBrandInstagram size={22} stroke={1.6} />,
    card: (
      <div className="w-[min(300px,86vw)] p-3.5">
        <Head img="/nexmint-leaf.webp" contain title="@nexmint_" sub="NexMint Labs" />
        <p className="mt-3 text-[12.5px] leading-snug text-dim">Bastidores dos projetos e dicas de site para pequenos negócios.</p>
      </div>
    ),
  },
  {
    label: 'WhatsApp',
    href: WA_ORCAMENTO,
    icon: <IconBrandWhatsapp size={22} stroke={1.6} />,
    card: (
      <div className="w-[min(300px,86vw)] p-3.5">
        <Head img="/miguel.webp" title="Falar direto comigo" sub="Orçamento ou vaga" />
        <p className="mt-3 text-[12.5px] leading-snug text-dim">Resposta em até 1 dia útil. A mensagem já vai escrita.</p>
      </div>
    ),
  },
];

function CopyEmail() {
  const [state, setState] = useState<'idle' | 'copied' | 'manual'>('idle');
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(EMAIL);
      ok = true;
    } catch {
      ok = false;
    }
    setState(ok ? 'copied' : 'manual');
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), ok ? 3000 : 8000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="relative grid h-11 place-items-center rounded-2xl bg-ink px-5 font-medium text-canvas transition-all hover:bg-white active:scale-95"
    >
      <span className={`col-start-1 row-start-1 transition-all duration-500 ${state === 'idle' ? '' : 'opacity-0 blur-[2px]'}`}>
        Copiar meu e-mail
      </span>
      <span
        aria-live="polite"
        className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-500 ${state === 'idle' ? 'opacity-0 blur-[2px]' : ''}`}
      >
        {state === 'manual' ? EMAIL : state === 'copied' ? 'E-mail copiado!' : ''}
      </span>
    </button>
  );
}

export default function ContactCards() {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [out, setOut] = useState<{ index: number; dir: number; key: number } | null>(null);
  const [key, setKey] = useState(0);
  const [moving, setMoving] = useState(false);
  const [box, setBox] = useState({ left: 0, width: 0, height: 0 });
  const inner = useRef<HTMLDivElement>(null);
  const icons = useRef<(HTMLAnchorElement | null)[]>([]);

  useLayoutEffect(() => {
    const c = inner.current;
    const a = icons.current[idx];
    if (!open || !c || !a) return;
    setBox({ left: a.offsetLeft + a.offsetWidth / 2, width: c.offsetWidth, height: c.offsetHeight });
  }, [open, idx]);

  useEffect(() => {
    if (!out) return;
    const t = setTimeout(() => setOut(null), 400);
    return () => clearTimeout(t);
  }, [out]);

  const enter = (i: number) => {
    if (open && i === idx) return;
    if (open) {
      const d = Math.sign(i - idx) || 1;
      setOut({ index: idx, dir: d, key });
      setDir(d);
    }
    setMoving(open);
    setIdx(i);
    setKey((k) => k + 1);
    setOpen(true);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyEmail />
      <div
        className="relative flex"
        onMouseLeave={() => {
          setOpen(false);
          setOut(null);
          setMoving(false);
        }}
      >
        {ITEMS.map((it, i) => (
          <a
            key={it.label}
            ref={(el) => void (icons.current[i] = el)}
            href={it.href}
            target="_blank"
            rel="noreferrer"
            aria-label={it.label}
            onMouseEnter={() => enter(i)}
            onFocus={() => enter(i)}
            onBlur={() => setOpen(false)}
            className="z-10 grid size-11 place-items-center rounded-xl text-mute transition-colors hover:text-ink focus-visible:text-ink"
          >
            {it.icon}
          </a>
        ))}
        <div
          aria-hidden={!open}
          style={{ left: box.left, width: box.width, height: box.height, contain: 'paint' }}
          className={`cc absolute bottom-[calc(100%+0.5rem)] z-20 flex origin-bottom items-end overflow-hidden rounded-3xl border border-line bg-surface-hi shadow-[0_24px_60px_-12px_rgb(0_0_0/0.7)] ${
            moving
              ? 'transition-[left,width,height,opacity,transform] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)]'
              : 'transition-[opacity,transform] duration-200 ease-out'
          } ${open ? '-translate-x-1/2 scale-100 opacity-100' : 'pointer-events-none -translate-x-1/2 translate-y-1 scale-[0.97] opacity-0'}`}
        >
          {out && (
            <div
              key={`out-${out.key}`}
              className="absolute"
              style={{ '--cc-dir': out.dir, animation: 'cc-out 0.35s cubic-bezier(0.32,0.72,0,1) forwards' } as CSSProperties}
            >
              {ITEMS[out.index].card}
            </div>
          )}
          <div
            key={`in-${key}`}
            ref={inner}
            className="absolute"
            style={
              { '--cc-dir': dir, animation: moving ? 'cc-in 0.4s cubic-bezier(0.32,0.72,0,1) backwards' : undefined } as CSSProperties
            }
          >
            {ITEMS[idx].card}
          </div>
        </div>
      </div>
    </div>
  );
}
