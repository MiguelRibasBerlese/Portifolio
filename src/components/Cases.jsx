import { useState } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useHoverStyle } from '../hooks/useHoverStyle';
import Separator from './Separator';

function useCaseHover() {
  const [hover, setHover] = useState(false);
  const handlers = { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false) };
  return [hover, handlers];
}

function CaseArrow({ hover, style }) {
  return (
    <span
      style={{
        position: 'absolute',
        color: '#1ABC9C',
        fontSize: 20,
        opacity: hover ? 1 : 0,
        transform: hover ? 'none' : 'translateX(-8px)',
        transition: 'opacity 0.3s, transform 0.3s',
        ...style,
      }}
    >
      →
    </span>
  );
}

function DetailLink() {
  const [style, handlers] = useHoverStyle(
    { color: '#1ABC9C' },
    { color: '#22D3AB', textDecoration: 'underline', textUnderlineOffset: '4px' },
  );
  return (
    <a href="#contato" style={style} {...handlers}>ver detalhes</a>
  );
}

function MintboardLink() {
  const [style, handlers] = useHoverStyle(
    { fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: '#1ABC9C' },
    { color: '#22D3AB', textDecoration: 'underline', textUnderlineOffset: '4px' },
  );
  return (
    <a href="https://mintboard.nexmintlab.com" target="_blank" rel="noreferrer" style={style} {...handlers}>
      mintboard.nexmintlab.com ↗
    </a>
  );
}

export default function Cases() {
  const revealHubml = useRevealOnScroll('case');
  const revealMintboard = useRevealOnScroll('case');
  const revealTcc = useRevealOnScroll('case');
  const [hoverHubml, hoverHubmlHandlers] = useCaseHover();
  const [hoverMintboard, hoverMintboardHandlers] = useCaseHover();
  const [hoverTcc, hoverTccHandlers] = useCaseHover();

  const articleStyle = (hover) => ({
    position: 'relative',
    transition: 'background 0.2s',
    background: hover ? '#111111' : 'transparent',
  });

  const barStyle = (hover) => ({
    content: '""',
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 2,
    background: '#1ABC9C',
    transform: hover ? 'scaleY(1)' : 'scaleY(0)',
    transformOrigin: 'top',
    transition: 'transform 0.3s',
  });

  const h2Style = (hover, size) => ({
    fontFamily: "'Space Grotesk',sans-serif",
    fontWeight: 700,
    fontSize: size, // clamp() string, e.g. 'clamp(24px,5vw,36px)'
    lineHeight: 1.25,
    letterSpacing: '-0.01em',
    margin: '0 0 24px',
    textWrap: 'balance',
    color: hover ? '#1ABC9C' : '#FFFFFF',
    transition: 'color 0.2s',
  });

  return (
    <section
      id="projetos"
      style={{ padding: 'clamp(64px,14vw,96px) clamp(20px,6vw,64px)', maxWidth: 1180, boxSizing: 'border-box' }}
    >
      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#888888', marginBottom: 64 }}>
        Cases — trabalho selecionado
      </div>

      {/* HubML */}
      <article
        ref={revealHubml}
        {...hoverHubmlHandlers}
        className="grid grid-cols-1 md:grid-cols-[7fr_4fr] gap-8 md:gap-20 p-6 md:p-12 mx-0 md:-mx-10"
        style={{ ...articleStyle(hoverHubml), borderRadius: 8 }}
      >
        <div style={barStyle(hoverHubml)} />
        <div>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#1ABC9C', marginBottom: 20 }}>
            Problema resolvido
          </div>
          <h2 style={h2Style(hoverHubml, 'clamp(24px,5vw,36px)')}>
            Automatizei a publicação de 960 produtos no Mercado Livre quando nenhuma ferramenta do mercado conseguia.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: '#888888', margin: 0, maxWidth: 560 }}>
            O catálogo exigia mapeamento de categorias, atributos obrigatórios variáveis por categoria e validação contra a API do Mercado Livre em escala. Ferramentas prontas quebravam ou fabricavam dados. Construí um pipeline que valida, enriquece e publica cada anúncio com dados reais.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingTop: 'clamp(0px,6vw,52px)', position: 'relative' }}>
          <CaseArrow hover={hoverHubml} style={{ top: 52, right: 0 }} />
          <div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555555', marginBottom: 10 }}>stack/</div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, lineHeight: 1.9, color: '#FFFFFF' }}>NestJS · TypeScript · Prisma · PostgreSQL · ML API</div>
          </div>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555555', marginBottom: 10 }}>resultado/</div>
            <div style={{ fontSize: 14, lineHeight: 1.7, color: '#888888' }}>Centenas de anúncios ativos em produção, validação inteligente de dados, zero dado fabricado.</div>
          </div>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: '#888888' }}>
            Privado — <DetailLink />
          </div>
        </div>
      </article>

      <Separator style={{ margin: '32px 0' }} />

      {/* MintBoard */}
      <article
        ref={revealMintboard}
        {...hoverMintboardHandlers}
        className="grid grid-cols-1 md:grid-cols-[4fr_7fr] gap-8 md:gap-20 p-6 md:p-12 mx-0 md:-mx-10"
        style={{ ...articleStyle(hoverMintboard), borderRadius: 8 }}
      >
        <div style={barStyle(hoverMintboard)} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingTop: 'clamp(0px,6vw,52px)' }}>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555555', marginBottom: 10 }}>stack/</div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, lineHeight: 1.9, color: '#FFFFFF' }}>React · Node.js · PostgreSQL · Claude API · Stripe · Vercel</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#1ABC9C', display: 'inline-block' }} />
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: '#888888' }}>Beta ativo</span>
          </div>
          <MintboardLink />
        </div>
        <div style={{ position: 'relative' }}>
          <CaseArrow hover={hoverMintboard} style={{ top: 0, right: 0 }} />
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#1ABC9C', marginBottom: 20 }}>
            Produto em produção
          </div>
          <h2 style={h2Style(hoverMintboard, 'clamp(24px,5vw,36px)')}>
            SaaS CRM flat-rate para agências digitais brasileiras. Co-fundei, arquitetei e desenvolvi.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: '#888888', margin: 0, maxWidth: 560 }}>
            Da concepção ao deploy: modelagem do domínio, arquitetura da API, frontend, billing com Stripe e automações com IA. Um produto real, com clientes reais, em beta ativo.
          </p>
        </div>
      </article>

      <Separator style={{ margin: '32px 0' }} />

      {/* TCC */}
      <article
        ref={revealTcc}
        {...hoverTccHandlers}
        className="grid grid-cols-1 md:grid-cols-[7fr_4fr] gap-8 md:gap-20 p-6 md:p-10 mx-0 md:-mx-10"
        style={{ ...articleStyle(hoverTcc), borderRadius: 8 }}
      >
        <div style={barStyle(hoverTcc)} />
        <div>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#1ABC9C', marginBottom: 20 }}>
            Em desenvolvimento
          </div>
          <h2 style={h2Style(hoverTcc, 'clamp(22px,3.5vw,26px)')}>
            SaaS para gestão de cuidado de pacientes crônicos e idosos.
          </h2>
        </div>
        <div style={{ paddingTop: 'clamp(0px,6vw,44px)' }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555555', marginBottom: 10 }}>stack/</div>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: '#888888' }}>A definir</div>
        </div>
      </article>

      <Separator style={{ margin: '32px 0' }} />

      {/* Acadêmicos */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 24, padding: '8px 0' }}>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555555', flexShrink: 0 }}>
          Projetos de base
        </div>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: '#888888' }}>PHP · Java · Kotlin · Android</div>
      </div>
    </section>
  );
}
