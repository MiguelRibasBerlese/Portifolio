import { useHoverStyle } from '../hooks/useHoverStyle';

const linkBase = { fontFamily: "'JetBrains Mono',monospace", fontSize: 14, color: '#FFFFFF' };
const linkHover = { color: '#1ABC9C', textDecoration: 'underline', textUnderlineOffset: '5px' };

function ContactLink({ href, target, children }) {
  const [style, handlers] = useHoverStyle(linkBase, linkHover);
  return (
    <a href={href} target={target} rel={target ? 'noreferrer' : undefined} style={style} {...handlers}>
      {children}
    </a>
  );
}

export default function Contact() {
  return (
    <footer
      id="contato"
      style={{ padding: 'clamp(72px,18vw,112px) clamp(20px,6vw,64px) clamp(56px,10vw,80px)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
    >
      <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 'clamp(32px,8vw,60px)', letterSpacing: '-0.02em', margin: '0 0 20px' }}>
        Vamos conversar.
      </h2>
      <p style={{ fontSize: 18, color: '#888888', margin: '0 0 48px' }}>
        Aberto para projetos, parcerias e oportunidades.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(20px,6vw,40px)', marginBottom: 'clamp(56px,12vw,96px)', justifyContent: 'center' }}>
        <ContactLink href="mailto:miguelberlese14@gmail.com">Email</ContactLink>
        <ContactLink href="https://linkedin.com/in/miguel-ribas-berlese-2927b0339" target="_blank">LinkedIn</ContactLink>
        <ContactLink href="https://github.com/MiguelRibasBerlese" target="_blank">GitHub</ContactLink>
        <ContactLink href="https://wa.me/5516994016174" target="_blank">WhatsApp</ContactLink>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40, borderTop: '1px solid #1A1A1A', padding: '32px 0 8px', width: '100%', maxWidth: 1052, flexWrap: 'wrap' }}>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: '#555555', whiteSpace: 'nowrap' }}>
          © 2026 Miguel Ribas Berlese
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: '#555555', whiteSpace: 'nowrap' }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#1ABC9C', display: 'inline-block' }} />
          Disponível para novos projetos
        </div>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: '#555555', whiteSpace: 'nowrap' }}>
          Ribeirão Preto, SP — Brasil
        </div>
      </div>
    </footer>
  );
}
