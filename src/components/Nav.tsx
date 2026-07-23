import { useEffect, useState } from 'react';
import { Magnetic } from './ui';

const LINKS = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#sobre', label: 'Sobre' },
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

  // Scroll spy por IntersectionObserver: a faixa -45%/-45% marca a seção que
  // está no meio da tela, não a que só encostou na borda.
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
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-surface-hi bg-canvas/85 backdrop-blur' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="font-mono text-sm tracking-[-0.01em] text-ink transition-opacity hover:opacity-70">
          miguel<span className="text-accent">.</span>berlese
        </a>

        <div className="hidden items-center gap-8 md:flex">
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
              {/* Traço do accent: cresce da esquerda no hover e fica na seção ativa. */}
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
              href="https://wa.me/5516994016174"
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded bg-ink px-4 py-2 text-sm text-canvas transition-opacity hover:opacity-80"
            >
              Falar comigo
            </a>
          </Magnetic>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className="flex flex-col gap-1.5 p-2 md:hidden"
        >
          <span
            className={`h-px w-5 bg-ink transition-transform duration-300 ${open ? 'translate-y-[3px] rotate-45' : ''}`}
          />
          <span
            className={`h-px w-5 bg-ink transition-transform duration-300 ${open ? '-translate-y-[3px] -rotate-45' : ''}`}
          />
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-5 border-t border-surface-hi bg-canvas px-5 py-6 md:hidden">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-dim">
              {l.label}
            </a>
          ))}
          <a href="https://wa.me/5516994016174" target="_blank" rel="noreferrer" className="text-accent">
            Falar comigo
          </a>
        </div>
      )}
    </nav>
  );
}
