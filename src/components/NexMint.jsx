import { useHoverStyle } from '../hooks/useHoverStyle';

function SiteLink() {
  const [style, handlers] = useHoverStyle(
    { fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: '#FFFFFF' },
    { color: '#1ABC9C' },
  );
  return <a href="https://nexmintlab.com" target="_blank" rel="noreferrer" style={style} {...handlers}>nexmintlab.com ↗</a>;
}

function InstagramLink() {
  const [style, handlers] = useHoverStyle(
    { fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: '#888888' },
    { color: '#1ABC9C' },
  );
  return <a href="https://instagram.com/nexmint__" target="_blank" rel="noreferrer" style={style} {...handlers}>@nexmint__ ↗</a>;
}

export default function NexMint() {
  return (
    <section style={{ background: '#111111', padding: 'clamp(56px,12vw,80px) clamp(20px,6vw,64px)' }}>
      <div className="flex-col md:flex-row md:items-end gap-8 md:gap-16" style={{ maxWidth: 1052, display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#1ABC9C', marginBottom: 18 }}>
            NexMint Labs
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 'clamp(26px,5vw,36px)', letterSpacing: '-0.01em', margin: '0 0 16px' }}>
            Co-fundador da NexMint Labs
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: '#888888', margin: 0, maxWidth: 520 }}>
            Construo produtos digitais sob medida e SaaS para empresas brasileiras.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flexShrink: 0, paddingBottom: 4 }}>
          <SiteLink />
          <InstagramLink />
        </div>
      </div>
    </section>
  );
}
