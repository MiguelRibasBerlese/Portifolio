import { Fragment, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { atraso, semMovimento } from './motion';

/* Todo o movimento do site é CSS. O JS aqui só faz o que CSS não faz: decidir
   quando um elemento entrou em tela e ler a posição do scroll. Transição,
   curva e escalonamento moram no index.css — trocar a biblioteca de animação
   por `transition: transform` tirou 35 kB do bundle e o custo de montagem que
   vinha junto (o TBT no mobile era quase todo dela). */

/** Atraso de entrada. O escalonamento é do CSS; daqui só sai o número. */


/** Um observer pra página inteira em vez de um por elemento. Marca `.is-in` e
    solta o alvo: entrada é uma vez só, não vale ficar observando. */
export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('is-in');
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

    const fio = document.getElementById('fio');
    const fioFill = fio?.querySelector<HTMLElement>('.thread__fill') ?? null;

    let raf = 0;
    const escrever = () => {
      raf = 0;
      const y = window.scrollY;
      if (fio && fioFill) {
        // O fio acompanha um ponto a 60% da tela, não o topo: o "agora" da
        // leitura fica no meio do que a pessoa está vendo.
        const r = fio.getBoundingClientRect();
        const alvo = window.innerHeight * 0.6 - r.top;
        const p = semMovimento() ? 1 : Math.min(Math.max(alvo / r.height, 0), 1);
        fioFill.style.transform = `scaleY(${p.toFixed(4)})`;
        fio.style.setProperty('--fio', `${(p * 100).toFixed(2)}%`);
      }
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

/** Botão magnético: escreve a posição do cursor em custom property e deixa a
    transição do CSS fazer o atraso elástico. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`magnetic ${className ?? ''}`}
      onPointerMove={(e) => {
        // Só mouse: em touch o "magnético" vira um arrasto acidental.
        if (e.pointerType !== 'mouse') return;
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${(e.clientX - r.left - r.width / 2) * 0.3}px`);
        el.style.setProperty('--my', `${(e.clientY - r.top - r.height / 2) * 0.3}px`);
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty('--mx');
        e.currentTarget.style.removeProperty('--my');
      }}
    >
      {children}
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

/** Ticker infinito. A animação é CSS: 42s de translate não merecem JS. */
export function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee" aria-hidden>
      <div className={`marquee__track${reverse ? ' marquee__track--rev' : ''}`}>
        {[...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="whitespace-nowrap font-mono text-sm tracking-[-0.01em] text-mute"
          >
            {item}
            <span className="px-4 text-accent">/</span>
          </span>
        ))}
      </div>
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
      {/* Nó no fio da página: acende quando a seção entra e puxa um ramo até o rótulo. */}
      <span aria-hidden className="node absolute top-1/2 left-[-15.5px] md:left-[-27.5px]" />
      <span aria-hidden className="branch absolute top-1/2 left-[-12px] w-[12px] md:left-[-24px] md:w-[24px]" />
      <span aria-hidden className="h-px w-8 bg-accent/50" />
      {children}
    </p>
  );
}

/** O fio da página: uma linha só que atravessa todas as seções, se preenche
    com a rolagem e tem um ponto de luz na ponta. Cada Eyebrow é um nó nele.
    A posição acompanha a borda do container (1200px) em qualquer largura. */
export function Thread() {
  return (
    <div
      id="fio"
      aria-hidden
      className="thread pointer-events-none absolute inset-y-0 left-2 z-0 w-px md:left-[calc(max(0px,(100%-1200px)/2)+16px)]"
    >
      <span className="absolute inset-0 bg-gradient-to-b from-transparent via-line to-line" />
      <span className="thread__fill absolute inset-0 origin-top bg-gradient-to-b from-transparent via-accent/70 to-accent" />
      <span className="thread__head absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-hi" />
    </div>
  );
}
