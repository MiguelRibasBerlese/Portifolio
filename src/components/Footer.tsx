import { Logo } from './Logo';
import { useEffect, useId, useRef } from 'react';
import { LINKS, WA_ORCAMENTO } from '../data';
import { semMovimento } from './motion';

/* Rodapé com o "nascer" em gradiente: barras desfocadas em forma de sino,
   presas no fundo da tela, que crescem conforme o rodapé entra. Cores do
   site (do quase preto ao menta) no lugar do arco-íris do original. */

const W = 1271;
const H = 599;
const STOPS = [
  { o: 0, c: '#020605' },
  { o: 0.18, c: '#0a6e5c' },
  { o: 0.34, c: '#00b8aa' },
  { o: 0.48, c: '#45e3d3' },
  { o: 0.6, c: '#b4f7ef' },
  { o: 0.76, c: '#00b8aa' },
  { o: 1, c: '#00b8aa00' },
];

function bell(bars: number, peak: number, valley: number) {
  const mid = (bars - 1) / 2;
  return Array.from({ length: bars }, (_, i) => {
    const t = mid === 0 ? 0 : Math.abs(i - mid) / mid;
    return peak * H * (valley + (1 - valley) * (1 - Math.pow(t, 1.24)));
  });
}

const NAV = [
  { href: '#projetos', label: 'Projetos' },
  { href: '/umbraview/', label: 'Case UmbraView' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#nexmint', label: 'NexMint' },
  { href: '#stack', label: 'Stack' },
];

/** Fora da home, `base` é '/' e as âncoras viram '/#secao'. */
export default function Footer({ base = '' }: { base?: string }) {
  const link = (href: string) => (href.startsWith('#') ? base + href : href);
  const id = useId().replace(/:/g, '');
  const glow = useRef<HTMLDivElement>(null);
  const bars = bell(9, 0.98, 0.55);
  const bw = W / bars.length;

  useEffect(() => {
    const el = glow.current;
    if (!el) return;
    if (semMovimento()) {
      el.style.transform = 'scaleY(1)';
      return;
    }
    let raf = 0;
    const medir = () => {
      raf = 0;
      const h = el.offsetHeight || 1;
      const resto = document.documentElement.scrollHeight - innerHeight - scrollY;
      const v = Math.max(0, Math.min(1, (h - resto) / h));
      el.style.transform = `scaleY(${v})`;
    };
    const agendar = () => {
      if (!raf) raf = requestAnimationFrame(medir);
    };
    medir();
    addEventListener('scroll', agendar, { passive: true });
    addEventListener('resize', agendar, { passive: true });
    return () => {
      removeEventListener('scroll', agendar);
      removeEventListener('resize', agendar);
      cancelAnimationFrame(raf);
    };
  }, []);

  const col = 'font-mono text-[11px] uppercase tracking-[0.14em]';

  return (
    <footer className="relative border-t border-line" style={{ paddingBottom: '42vh' }}>
      <div className="mx-auto max-w-[1200px] px-5 pt-14 md:px-10">
        <div className="grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <a href={link('#top')} className="font-mono text-sm text-ink">
            <Logo />
          </a>
            <p className="mt-4 max-w-[34ch] text-sm leading-[1.6] text-dim">
              Full stack em Ribeirão Preto. Sites, sistemas e IA aplicada, do escopo ao deploy, pela NexMint Labs.
            </p>
          </div>
          <nav aria-label="Rodapé">
            <h3 className={`${col} text-ink`}>Navegue</h3>
            <ul className={`${col} mt-4 flex flex-col gap-3 text-mute`}>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={link(n.href)} className="transition-colors hover:text-ink">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className={`${col} text-ink`}>Contato</h3>
            <ul className={`${col} mt-4 flex flex-col gap-3 text-mute`}>
              <li>
                <a href={WA_ORCAMENTO} target="_blank" rel="noreferrer" className="hover:text-ink">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={LINKS.email} className="hover:text-ink">
                  E-mail
                </a>
              </li>
              <li>
                <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={LINKS.github} target="_blank" rel="noreferrer" className="hover:text-ink">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className={`${col} text-ink`}>NexMint</h3>
            <ul className={`${col} mt-4 flex flex-col gap-3 text-mute`}>
              <li>
                <a href={LINKS.nexmint} target="_blank" rel="noreferrer" className="hover:text-ink">
                  nexmintlab.com
                </a>
              </li>
              <li>
                <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="hover:text-ink">
                  Instagram
                </a>
              </li>
              <li>
                <a href={link('#nexmint')} className="hover:text-ink">
                  Preços
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className={`${col} flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-mute sm:flex-row`}>
          <span>© {new Date().getFullYear()} Miguel Ribas Berlese</span>
          <span>Aceitando projetos para 2027</span>
          <span>Ribeirão Preto, SP · remoto</span>
        </div>
      </div>

      <div
        ref={glow}
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[42vh] origin-bottom"
        style={{ transform: 'scaleY(0)', willChange: 'transform' }}
      >
        <svg className="block size-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id={`g-${id}`} x1="0" y1="1" x2="0" y2="0">
              {STOPS.map((s) => (
                <stop key={s.o} offset={s.o} stopColor={s.c} />
              ))}
            </linearGradient>
            <filter id={`b-${id}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation={15} />
            </filter>
          </defs>
          {bars.map((h, i) => (
            <g key={i} filter={`url(#b-${id})`}>
              <rect x={i * bw} y={H - h} width={bw * 1.23} height={h} fill={`url(#g-${id})`} />
            </g>
          ))}
        </svg>
      </div>
    </footer>
  );
}
