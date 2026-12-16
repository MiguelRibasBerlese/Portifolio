import { Logo } from './Logo';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { LINKS as SOCIAL, WA_ORCAMENTO } from '../data';

/* Menu cinético: o painel entra pela direita em três camadas escalonadas e os
   links sobem um a um, girando de leve até assentar. Tudo em CSS (transição
   com atraso por índice); o JS só abre, fecha e trava a rolagem do fundo. */

const LINKS = [
  { href: '#projetos', label: 'Projetos' },
  { href: '/umbraview/', label: 'UmbraView' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#nexmint', label: 'NexMint' },
  { href: '#stack', label: 'Stack' },
  { href: '#contato', label: 'Contato' },
];

const i = (n: number) => ({ '--i': n }) as CSSProperties;

/** Fora da home, `base` é '/' e as âncoras viram '/#secao'. */
export default function Nav({ base = '' }: { base?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() =>
    typeof location !== 'undefined' && location.pathname.startsWith('/umbraview') ? '/umbraview/' : '',
  );
  const link = (href: string) => (href.startsWith('#') ? base + href : href);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (base) return;
    const sections = LINKS.filter((l) => l.href.startsWith('#'))
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [base]);

  return (
    <>
      <nav
        aria-label="Principal"
        className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-300 ${
          scrolled && !open ? 'border-b border-line bg-canvas/80 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-10">
          <a href={link('#top')} aria-label="Miguel Berlese, início" className="transition-opacity hover:opacity-70">
            <Logo />
          </a>

          <div className="flex items-center gap-2 md:gap-5">
            <a
              href={WA_ORCAMENTO}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-accent/50 px-4 py-2 text-sm text-ink transition-colors hover:bg-accent hover:text-canvas sm:inline-block"
            >
              Pedir orçamento
            </a>
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-painel"
              className={`kn-toggle ${open ? 'is-open' : ''}`}
            >
              <span className="kn-toggle__text" aria-hidden>
                <span>Menu</span>
                <span>Fechar</span>
              </span>
              <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
              <svg aria-hidden viewBox="0 0 16 16" className="kn-toggle__icon">
                <path d="M7.33 16V0h1.34v16z" fill="currentColor" />
                <path d="M16 8.67H0V7.33h16z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div className={`kn ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="kn__overlay" onClick={() => setOpen(false)} />
        <div id="menu-painel" className="kn__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <span className="kn__layer" style={i(0)} />
          <span className="kn__layer" style={i(1)} />
          <span className="kn__layer" style={i(2)} />

          <div className="kn__content">
            <p className="kn__fade font-mono text-[11px] uppercase tracking-[0.16em] text-mute" style={i(0)}>
              Navegue
            </p>
            <ul className="mt-6">
              {LINKS.map((l, n) => (
                <li key={l.href} className="kn__mask">
                  <a
                    href={link(l.href)}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    aria-current={active === l.href ? 'true' : undefined}
                    className="kn__link group"
                    style={i(n)}
                  >
                    {l.label}
                    <span aria-hidden className="kn__arrow">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="kn__fade mt-auto grid gap-5 border-t border-line pt-6 sm:grid-cols-2" style={i(3)}>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">Projeto ou vaga</p>
                <a
                  href={WA_ORCAMENTO}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={open ? 0 : -1}
                  className="mt-2 inline-block text-ink transition-colors hover:text-accent"
                >
                  WhatsApp ↗
                </a>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">Redes</p>
                <p className="mt-2 flex gap-4 text-ink">
                  <a href={SOCIAL.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="hover:text-accent">
                    LinkedIn
                  </a>
                  <a href={SOCIAL.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="hover:text-accent">
                    GitHub
                  </a>
                  <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="hover:text-accent">
                    Instagram
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
