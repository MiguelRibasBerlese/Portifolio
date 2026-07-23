import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#stack', label: 'Stack' },
  { href: '#contato', label: 'Contato' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
            <a key={l.href} href={l.href} className="text-sm text-dim transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/5516994016174"
            target="_blank"
            rel="noreferrer"
            className="rounded bg-ink px-4 py-2 text-sm text-canvas transition-opacity hover:opacity-80"
          >
            Falar comigo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className="flex flex-col gap-1.5 p-2 md:hidden"
        >
          <span className="h-px w-5 bg-ink" />
          <span className="h-px w-5 bg-ink" />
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
