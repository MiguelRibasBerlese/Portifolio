import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { semMovimento } from './motion';

/* Abertura do hero, na sequência do Elias Author Hero:
   1. o nome entra só no contorno, varrido da esquerda pra direita;
   2. a cor preenche as letras na mesma direção;
   3. um ponto aparece no I de MIGUEL;
   4. o ponto vira um círculo que cresce e abre o site por dentro dele.
   Invertido para o tema escuro: a abertura é clara e o círculo revela o site escuro.
   Dura cerca de 2 s, some com um clique ou tecla e não roda com movimento reduzido. */

/** O hero começa a entrar quando o círculo começa a abrir, e a abertura toda leva FIM. */
const ABRE = 1.45;
const FIM = 2.25;
const INTRO_ATIVA = typeof window !== 'undefined' && !semMovimento();

if (INTRO_ATIVA) document.documentElement.style.setProperty('--intro', `${ABRE}s`);

export default function Intro() {
  const [on, setOn] = useState(INTRO_ATIVA);
  const raiz = useRef<HTMLDivElement>(null);
  const letraI = useRef<HTMLSpanElement>(null);

  // Centro do círculo: o pé do I de MIGUEL, medido antes da primeira pintura.
  useLayoutEffect(() => {
    if (!on || !raiz.current || !letraI.current) return;
    const r = letraI.current.getBoundingClientRect();
    raiz.current.style.setProperty('--x', `${r.left + r.width / 2}px`);
    raiz.current.style.setProperty('--y', `${r.top + r.height * 0.86}px`);
  }, [on]);

  useEffect(() => {
    if (!on) return;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    const fim = () => {
      html.style.overflow = '';
      setOn(false);
    };
    // Pular: o hero entra na hora em vez de esperar o resto da abertura.
    const pular = () => {
      html.style.setProperty('--intro', '0s');
      fim();
    };
    const t = window.setTimeout(fim, (FIM + 0.3) * 1000);
    window.addEventListener('pointerdown', pular, { once: true });
    window.addEventListener('keydown', pular, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('pointerdown', pular);
      window.removeEventListener('keydown', pular);
      html.style.overflow = '';
    };
  }, [on]);

  if (!on) return null;

  return (
    <div ref={raiz} className="intro" aria-hidden onAnimationEnd={(e) => e.target === raiz.current && setOn(false)}>
      <p className="intro__eyebrow">Engenheiro de software / full stack / NexMint</p>
      <div className="intro__name">
        <span className="intro__line">
          <span className="intro__stroke intro__stroke--accent">
            M<span ref={letraI}>I</span>GUEL
          </span>
          <span className="intro__fill intro__fill--accent">MIGUEL</span>
        </span>
        <span className="intro__line intro__line--2">
          <span className="intro__stroke">BERLESE</span>
          <span className="intro__fill">BERLESE</span>
        </span>
      </div>
      <span className="intro__dot" />
    </div>
  );
}
