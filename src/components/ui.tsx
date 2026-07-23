import { LazyMotion, domAnimation, m } from 'framer-motion';
import type { ReactNode } from 'react';

/** `m` + domAnimation em vez de `motion.*`: só o subconjunto de animação que
    o site usa entra no bundle (-45 kB). `strict` quebra o build se alguém
    voltar a usar `motion.*` e reintroduzir o motor inteiro. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}

/** Entrada única: fade + 16px. Nada de scroll-jacking, nada de parallax. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay, ease: [0.44, 0, 0.56, 1] }}
    >
      {children}
    </m.div>
  );
}

/** Movimento visual da Warp: o accent só aparece aqui. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-6 font-mono text-xs uppercase tracking-[0.01em] text-accent">{children}</p>
  );
}
