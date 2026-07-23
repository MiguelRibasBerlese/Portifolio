import { Fragment, useEffect, useRef, useState } from 'react';
import { useHoverStyle } from '../hooks/useHoverStyle';
import miguelPhoto from '../assets/miguel.jpeg';

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const H1_WORDS = ['Construo', 'sistemas', 'que', 'movem', 'negócios.'];

function up(el, delay) {
  if (!el) return;
  el.animate(
    [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }],
    { duration: 600, delay, easing: EASE, fill: 'backwards' },
  );
}

export default function Hero({ reveal }) {
  const eyebrowRef = useRef(null);
  const wordRefs = useRef([]);
  const lineRef = useRef(null);
  const subRef = useRef(null);
  const ctasRef = useRef(null);
  const counterRef = useRef(null);
  const photoRef = useRef(null);
  const [repos, setRepos] = useState(0);

  useEffect(() => {
    if (!reveal) return;
    up(eyebrowRef.current, 0);
    wordRefs.current.forEach((w, i) => up(w, 150 + i * 80));
    if (lineRef.current) {
      lineRef.current.animate([{ width: '0px' }, { width: '120px' }], { duration: 800, delay: 200, easing: EASE, fill: 'backwards' });
    }
    up(subRef.current, 400);
    up(ctasRef.current, 600);
    up(counterRef.current, 700);
    if (photoRef.current) {
      photoRef.current.animate(
        [{ opacity: 0, transform: 'scale(0.95)' }, { opacity: 1, transform: 'none' }],
        { duration: 900, delay: 300, easing: EASE, fill: 'backwards' },
      );
    }

    let dead = false;
    const target = 40;
    const start = performance.now();
    const tick = (t) => {
      if (dead) return;
      const p = Math.min(1, (t - start) / 1200);
      setRepos(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    const raf = requestAnimationFrame(tick);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
    };
  }, [reveal]);

  const [verCtaStyle, verCtaHandlers] = useHoverStyle(
    { display: 'inline-flex', alignItems: 'center', background: '#1ABC9C', color: '#0A0A0A', fontWeight: 600, fontSize: 15, padding: '13px 28px', borderRadius: 6, transition: 'background 0.2s' },
    { background: '#22D3AB', color: '#0A0A0A' },
  );
  const [ghCtaStyle, ghCtaHandlers] = useHoverStyle(
    { display: 'inline-flex', alignItems: 'center', color: '#FFFFFF', fontWeight: 500, fontSize: 15, padding: '13px 28px', border: '1px solid #2A2A2A', borderRadius: 6, transition: 'border-color 0.2s' },
    { borderColor: '#1ABC9C', color: '#FFFFFF' },
  );

  return (
    <header
      id="top"
      className="grid-cols-1 md:grid-cols-[13fr_7fr] px-5 md:pl-16 md:pr-0 min-h-0 md:min-h-[92vh]"
      style={{
        display: 'grid',
        gap: 48,
        alignItems: 'center',
        paddingTop: 'clamp(100px,22vw,120px)',
        paddingBottom: 'clamp(48px,10vw,80px)',
        boxSizing: 'border-box',
      }}
    >
      <div>
        <div ref={eyebrowRef} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#888888', marginBottom: 28 }}>
          Engenheiro de Software · Ribeirão Preto, BR
        </div>
        <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 'clamp(38px,7vw,72px)', lineHeight: 1.05, letterSpacing: '-0.02em', margin: 0, maxWidth: 820 }}>
          {H1_WORDS.map((word, i) => (
            <Fragment key={word}>
              <span
                ref={(el) => { wordRefs.current[i] = el; }}
                style={{ display: 'inline-block' }}
              >
                {word}
              </span>
              {i < H1_WORDS.length - 1 ? ' ' : ''}
            </Fragment>
          ))}
        </h1>
        <div ref={lineRef} style={{ width: 120, height: 1, background: '#1ABC9C', margin: '36px 0' }} />
        <p ref={subRef} style={{ fontSize: 18, lineHeight: 1.65, color: '#888888', maxWidth: 540, margin: '0 0 44px' }}>
          Co-fundador da NexMint Labs. Full-stack developer. Resolvo problemas complexos com arquitetura limpa e IA.
        </p>
        <div ref={ctasRef} style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <a href="#projetos" style={verCtaStyle} {...verCtaHandlers}>Ver projetos</a>
          <a href="https://github.com/MiguelRibasBerlese" target="_blank" rel="noreferrer" style={ghCtaStyle} {...ghCtaHandlers}>GitHub</a>
        </div>
        <div ref={counterRef} style={{ marginTop: 56, fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: '#888888', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#1ABC9C', display: 'inline-block' }} />
          <span>{repos} repos · 4 projetos em produção</span>
        </div>
      </div>
      <div ref={photoRef} className="justify-self-center md:justify-self-end mr-0 md:mr-[140px]" style={{ position: 'relative', maxWidth: 'min(400px,100%)' }}>
        <div style={{ position: 'absolute', top: 16, left: 16, right: -16, bottom: -16, border: '1px solid rgba(26,188,156,0.35)', borderRadius: 8 }} />
        <div style={{ position: 'relative', background: '#111111', border: '1px solid #2A2A2A', borderRadius: 8, padding: 12 }}>
          <div style={{ position: 'relative', borderRadius: 4, overflow: 'hidden' }}>
            <img
              src={miguelPhoto}
              alt="Miguel Ribas Berlese"
              style={{ display: 'block', width: '100%', height: 440, objectFit: 'cover', objectPosition: 'center top', filter: 'saturate(0.8) contrast(1.02)' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, #1ABC9C, transparent 70%)', opacity: 0.12, mixBlendMode: 'color' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.45), transparent 40%)' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 6px 4px' }}>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888888' }}>Miguel Ribas Berlese</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: '#1ABC9C' }}>co-founder / eng</span>
          </div>
        </div>
      </div>
    </header>
  );
}
