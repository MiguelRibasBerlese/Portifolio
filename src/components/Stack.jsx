import { useEffect, useRef, useState } from 'react';

const STACK_DATA = [
  { cat: 'frontend/', items: 'React 19 · TypeScript · TailwindCSS · Vite' },
  { cat: 'backend/', items: 'NestJS · Node.js · Python · PHP · Java' },
  { cat: 'mobile/', items: 'Flutter · Dart · Kotlin' },
  { cat: 'data/', items: 'PostgreSQL · Prisma · Firebase' },
  { cat: 'ai/', items: 'Claude API · ChatGPT · Gemini · Groq · Perplexity' },
  { cat: 'automacao/', items: 'n8n · Brevo · ManyChat · Playwright' },
  { cat: 'criativo/', items: 'Midjourney · Runway · Kling AI · Adobe Firefly · v0' },
  { cat: 'infra/', items: 'Vercel · Railway · Cloudflare R2 · Git' },
];

export default function Stack() {
  const sectionRef = useRef(null);
  const [term, setTerm] = useState({ started: false, line: 0, chars: 0, done: false });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const timers = [];

    const step = (line, chars) => {
      if (line >= STACK_DATA.length) {
        setTerm((prev) => ({ ...prev, done: true }));
        return;
      }
      const lineText = STACK_DATA[line].items;
      const nextChars = chars < lineText.length ? chars + 3 : 0;
      const nextLine = chars < lineText.length ? line : line + 1;
      setTerm({ started: true, line: nextLine, chars: nextChars, done: false });
      timers.push(setTimeout(() => step(nextLine, nextChars), 30));
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          setTerm({ started: true, line: 0, chars: 0, done: false });
          timers.push(setTimeout(() => step(0, 0), 30));
        });
      },
      { threshold: 0.15 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const typedRows = STACK_DATA.map((r, i) => {
    if (!term.started) return { cat: r.cat, text: r.items, visible: true, cursor: false };
    if (i < term.line) return { cat: r.cat, text: r.items, visible: true, cursor: false };
    if (i === term.line && !term.done) return { cat: r.cat, text: r.items.slice(0, term.chars), visible: true, cursor: true };
    return { cat: r.cat, text: r.items, visible: term.done, cursor: false };
  });

  return (
    <section
      id="stack"
      ref={sectionRef}
      style={{ padding: 'clamp(64px,14vw,96px) clamp(20px,6vw,64px)', maxWidth: 1180, boxSizing: 'border-box' }}
    >
      <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 'clamp(28px,5vw,40px)', letterSpacing: '-0.01em', margin: '0 0 56px' }}>
        Com o que trabalho
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-0 md:gap-x-20 gap-y-9" style={{ maxWidth: 920, minHeight: 300, alignContent: 'start' }}>
        {typedRows.map((row, i) => row.visible && (
          <div key={STACK_DATA[i].cat} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 24, alignItems: 'baseline' }}>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: '#1ABC9C' }}>{row.cat}</div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, lineHeight: 1.9, color: '#888888' }}>
              {row.text}
              {row.cursor && <span style={{ color: '#1ABC9C' }}>▌</span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
