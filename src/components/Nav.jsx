import { useEffect, useState } from 'react';
import { useHoverStyle } from '../hooks/useHoverStyle';

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const linkBase = { fontSize: 14, color: '#888888' };
const linkHover = { color: '#FFFFFF', textDecoration: 'underline', textDecorationColor: '#1ABC9C', textUnderlineOffset: '4px' };

function NavLink({ href, children, onClick }) {
  const [style, handlers] = useHoverStyle(linkBase, linkHover);
  return (
    <a href={href} style={style} onClick={onClick} {...handlers}>
      {children}
    </a>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const [logoStyle, logoHandlers] = useHoverStyle(
    { display: 'flex', alignItems: 'center', gap: 9 },
    { opacity: 0.85 },
  );
  const [ghStyle, ghHandlers] = useHoverStyle(
    { display: 'flex', alignItems: 'center', gap: 8, fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: '#888888', border: '1px solid #2A2A2A', borderRadius: 6, transition: 'padding 0.4s ' + EASE + ', border-color 0.2s, color 0.2s' },
    { borderColor: '#1ABC9C', color: '#FFFFFF' },
  );

  return (
    <>
    <nav
      style={{
        position: 'fixed',
        top: scrolled ? 'clamp(8px,3vw,18px)' : 0,
        left: scrolled ? 'clamp(12px,5vw,64px)' : 0,
        right: scrolled ? 'clamp(12px,5vw,64px)' : 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: scrolled ? '0 clamp(16px,4vw,32px)' : '0 clamp(20px,6vw,64px)',
        height: scrolled ? 52 : 84,
        borderRadius: scrolled ? 26 : 0,
        background: scrolled ? 'rgba(16,16,16,0.72)' : 'rgba(10,10,10,0)',
        backdropFilter: scrolled ? 'blur(16px) saturate(140%)' : 'blur(0px)',
        boxShadow: scrolled ? '0 1px 0 rgba(26,188,156,0.15), 0 16px 40px rgba(0,0,0,0.45)' : 'none',
        border: `1px solid ${scrolled ? 'rgba(42,42,42,0.7)' : 'rgba(26,26,26,0)'}`,
        transition: `top 0.4s ${EASE}, left 0.4s ${EASE}, right 0.4s ${EASE}, height 0.4s ${EASE}, border-radius 0.4s ${EASE}, background 0.4s ${EASE}, box-shadow 0.4s ${EASE}, border-color 0.4s ${EASE}, backdrop-filter 0.4s ${EASE}`,
      }}
    >
      <a href="#top" style={logoStyle} {...logoHandlers}>
        <span
          style={{
            width: scrolled ? 6 : 8,
            height: scrolled ? 6 : 8,
            borderRadius: '50%',
            background: '#1ABC9C',
            boxShadow: '0 0 8px rgba(26,188,156,0.7)',
            transition: `width 0.4s ${EASE}, height 0.4s ${EASE}`,
          }}
        />
        <span
          style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontWeight: 600,
            fontSize: scrolled ? 14 : 16,
            letterSpacing: '-0.01em',
            transition: `font-size 0.4s ${EASE}`,
          }}
        >
          <span style={{ color: '#1ABC9C' }}>{'<'}</span>
          <span style={{ color: '#FFFFFF' }}>MRB</span>
          <span style={{ color: '#1ABC9C' }}>{' />'}</span>
        </span>
      </a>
      <div className="hidden md:flex" style={{ alignItems: 'center', gap: 36 }}>
        <NavLink href="#projetos">Projetos</NavLink>
        <NavLink href="#stack">Stack</NavLink>
        <NavLink href="#contato">Contato</NavLink>
        <a
          href="https://github.com/MiguelRibasBerlese"
          target="_blank"
          rel="noreferrer"
          style={{ ...ghStyle, padding: scrolled ? '6px 10px' : '7px 14px' }}
          {...ghHandlers}
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" style={{ flexShrink: 0 }}>
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
          </svg>
          <span
            style={{
              display: 'inline-block',
              maxWidth: scrolled ? 0 : 46,
              opacity: scrolled ? 0 : 1,
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              transition: `max-width 0.4s ${EASE}, opacity 0.25s`,
            }}
          >
            GitHub
          </span>
        </a>
      </div>
      <button
        className="flex md:hidden"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        style={{ flexDirection: 'column', gap: 5, background: 'none', border: 'none', padding: 8, cursor: 'pointer' }}
      >
        <span style={{ width: 20, height: 2, background: '#FFFFFF', transition: `transform 0.3s ${EASE}`, transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none' }} />
        <span style={{ width: 20, height: 2, background: '#FFFFFF', opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
        <span style={{ width: 20, height: 2, background: '#FFFFFF', transition: `transform 0.3s ${EASE}`, transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
      </button>
    </nav>
    {menuOpen && (
      <div
        className="flex md:hidden"
        style={{
          position: 'fixed',
          top: 88,
          left: 16,
          right: 16,
          zIndex: 99,
          flexDirection: 'column',
          gap: 20,
          padding: '24px 28px',
          background: 'rgba(16,16,16,0.92)',
          backdropFilter: 'blur(16px) saturate(140%)',
          border: '1px solid rgba(42,42,42,0.7)',
          borderRadius: 16,
          boxShadow: '0 16px 40px rgba(0,0,0,0.45)',
        }}
      >
        <NavLink href="#projetos" onClick={() => setMenuOpen(false)}>Projetos</NavLink>
        <NavLink href="#stack" onClick={() => setMenuOpen(false)}>Stack</NavLink>
        <NavLink href="#contato" onClick={() => setMenuOpen(false)}>Contato</NavLink>
        <a href="https://github.com/MiguelRibasBerlese" target="_blank" rel="noreferrer" style={linkBase} onClick={() => setMenuOpen(false)}>GitHub</a>
      </div>
    )}
    </>
  );
}
