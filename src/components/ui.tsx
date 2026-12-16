import { Fragment, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { atraso, semMovimento } from './motion';

/* Todo o movimento do site é CSS. O JS aqui só faz o que CSS não faz: decidir
   quando um elemento entrou em tela e ler a posição do scroll. Transição,
   curva e escalonamento moram no index.css — trocar a biblioteca de animação
   por `transition: transform` tirou 35 kB do bundle e o custo de montagem que
   vinha junto (o TBT no mobile era quase todo dela). */

/** Atraso de entrada. O escalonamento é do CSS; daqui só sai o número. */


/** Um observer pra página inteira em vez de um por elemento. Marca `data-in` e
    solta o alvo: entrada é uma vez só, não vale ficar observando. Atributo e não
    classe: o React reescreve className em todo re-render (aba ativa, hover) e
    apagava a marca, deixando o elemento invisível. */
export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute('data-in', '');
          io.unobserve(e.target);
        }
      },
      { threshold: 0.15 },
    );
    document
      .querySelectorAll('[data-reveal="view"], [data-split="view"]')
      .forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return <>{children}</>;
}

/** Barra de progresso e parallax do retrato no mesmo listener, coalescidos por
    rAF: dois handlers separados leem layout duas vezes no mesmo frame. */
export function ScrollFX() {
  useEffect(() => {
    // Com scroll-driven animations a barra é CSS puro; o JS só cobre o resto.
    const barra = CSS.supports('animation-timeline: scroll()') ? null : document.getElementById('progresso');
    const parallax = semMovimento()
      ? []
      : [...document.querySelectorAll<HTMLElement>('[data-parallax]')];

    let raf = 0;
    const escrever = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barra) barra.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      for (const el of parallax) {
        // Teto de 80px: o deslocamento é do hero, e sem trava ele continuaria
        // subindo página afora até virar centenas de pixels de nada.
        const d = Math.min(y * Number(el.dataset.parallax), 80);
        el.style.transform = `translate3d(0, ${(-d).toFixed(1)}px, 0)`;
      }
    };
    const agendar = () => {
      if (!raf) raf = requestAnimationFrame(escrever);
    };

    escrever();
    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', agendar, { passive: true });
    return () => {
      window.removeEventListener('scroll', agendar);
      window.removeEventListener('resize', agendar);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      id="progresso"
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
      style={{ transform: 'scaleX(0)' }}
    />
  );
}

/** Entrada padrão. `load` para o que já nasce em tela: anima direto pelo CSS,
    sem esperar o JS, o que tira o hero do caminho crítico da primeira pintura.
    `blur` só em bloco de texto — desfoque em card grande custa GPU e não se vê. */
export function Reveal({
  children,
  delay = 0,
  className,
  blur = false,
  load = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  blur?: boolean;
  load?: boolean;
}) {
  return (
    <div
      className={className}
      style={atraso(delay)}
      data-reveal={load ? 'load' : 'view'}
      data-blur={blur ? '' : undefined}
    >
      {children}
    </div>
  );
}

/** Revelação por palavra atrás de máscara: cada palavra sobe de dentro do
    próprio recorte. Precisa de leading >= 1 no elemento pai, senão o
    overflow-hidden corta as maiúsculas. */
export function SplitWords({
  text,
  className,
  delay = 0,
  stagger = 0.05,
  load = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  load?: boolean;
}) {
  return (
    <span className={className} data-split={load ? 'load' : 'view'}>
      {/* aria-label no pai + aria-hidden aqui: o leitor de tela lê a frase
          inteira, não palavra solta. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(' ').map((word, i) => (
          // O espaço vai FORA da máscara: dentro dela ele é engolido pelo
          // inline-flex, e as palavras saem coladas.
          <Fragment key={`${word}-${i}`}>
            <span className="split__mask" style={atraso(delay + i * stagger)}>
              <span className="split__word">{word}</span>
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </span>
  );
}

/** Halo do accent seguindo o cursor dentro do card. O gradiente é CSS; o JS só
    move duas variáveis, então nada re-renderiza. */
export function Spotlight({
  children,
  className,
  flow = false,
}: {
  children: ReactNode;
  className?: string;
  flow?: boolean;
}) {
  return (
    <div
      className={`group relative isolate ${flow ? 'flow' : ''} ${className ?? ''}`}
      onPointerMove={(e) => {
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--sx', `${e.clientX - r.left}px`);
        el.style.setProperty('--sy', `${e.clientY - r.top}px`);
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty('--sx');
        e.currentTarget.style.removeProperty('--sy');
      }}
    >
      <span
        aria-hidden
        className="spot__glow pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="spot__ring pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      {children}
    </div>
  );
}

/** Contagem até o número ao entrar em tela. Escreve em textContent em vez de
    setState: 90 frames de render por um numeral é desperdício. */
export function Counter({
  to,
  className,
  prefix = '',
  suffix = '',
}: {
  to: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const escreve = (n: number) => {
      el.textContent = `${prefix}${n}${suffix}`;
    };
    // O HTML já nasce com o número final (bom pra quem não roda JS e pra
    // buscador). Só zera quando vai mesmo animar.
    if (semMovimento()) return;
    escreve(0);

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const inicio = performance.now();
        const passo = (agora: number) => {
          // Mesma curva expo-out do resto do site, à mão.
          const p = Math.min((agora - inicio) / 1600, 1);
          escreve(Math.round(to * (1 - (1 - p) ** 3)));
          if (p < 1) raf = requestAnimationFrame(passo);
        };
        raf = requestAnimationFrame(passo);
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {`${prefix}${to}${suffix}`}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="relative mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.01em] text-accent">
      <span aria-hidden className="h-px w-8 bg-accent/50" />
      {children}
    </p>
  );
}

/* Botão de camadas: sombra dura que "afunda" no hover e um disco de anéis
   que gira devagar e varre o botão da esquerda pra direita. Diferente do
   original, o texto continua visível no hover: botão que some o próprio
   rótulo na hora do clique custa conversão. */
type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  external?: boolean;
  className?: string;
  onClick?: () => void;
};

export function Btn({ href, children, variant = 'primary', external, className = '', onClick }: BtnProps) {
  const ext = external ?? /^https?:/.test(href);
  return (
    <a
      href={href}
      onClick={onClick}
      target={ext ? '_blank' : undefined}
      rel={ext ? 'noreferrer' : undefined}
      className={`btn btn--${variant} group ${className}`}
    >
      <svg aria-hidden className="btn__disk" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" className="btn__r1" />
        <circle cx="50" cy="50" r="42" className="btn__r2" />
        <circle cx="50" cy="50" r="34" className="btn__r3" />
        <circle cx="50" cy="50" r="26" className="btn__r4" />
        <path
          d="M50 30 L55.5 44.5 L70 50 L55.5 55.5 L50 70 L44.5 55.5 L30 50 L44.5 44.5 Z"
          className="btn__star"
        />
      </svg>
      <span className="btn__label">{children}</span>
    </a>
  );
}
