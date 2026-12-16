import { useEffect, useState } from 'react';
import { WA_ORCAMENTO } from '../data';
import { Magnetic } from './ui';

const LINKS = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#nexmint', label: 'NexMint' },
  { href: '#stack', label: 'Stack' },
  { href: '#contato', label: 'Contato' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Esc fecha o menu do celular; abrir/fechar trava a rolagem do fundo.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  // Scroll spy: a faixa -45%/-45% marca a seção que está no meio da tela.
  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Principal"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-canvas/80 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="font-mono text-sm tracking-[-0.01em] text-ink transition-opacity hover:opacity-70">
          miguel<span className="text-accent">.</span>berlese
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? 'true' : undefined}
              className={`group relative py-1 text-sm transition-colors ${
                active === l.href ? 'text-ink' : 'text-dim hover:text-ink'
              }`}
            >
              {l.label}
              <span
                aria-hidden
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                  active === l.href ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </a>
          ))}
          <Magnetic>
            <a
              href={WA_ORCAMENTO}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full bg-accent px-4 py-2 text-sm font-medium text-canvas transition-colors hover:bg-accent-hi"
            >
              Pedir orçamento
            </a>
          </Magnetic>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className="-mr-2 flex size-11 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-px w-5 bg-ink transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
          />
          <span
            className={`h-px w-5 bg-ink transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
          />
        </button>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-canvas px-5 py-8 lg:hidden"
      >
        <ul className="flex flex-col">
          {LINKS.map((l, i) => (
            <li key={l.href} data-reveal={open ? 'load' : undefined} style={{ ['--d' as string]: `${i * 0.05}s` }}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line py-4 font-display text-2xl text-ink"
              >
                {l.label}
                <span aria-hidden className="text-accent">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={WA_ORCAMENTO}
          target="_blank"
          rel="noreferrer"
          className="mt-8 flex justify-center rounded-full bg-accent px-5 py-4 font-medium text-canvas"
        >
          Pedir orçamento no WhatsApp
        </a>
      </div>
    </nav>
  );
}
