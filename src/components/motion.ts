import type { CSSProperties } from 'react';

/** Atraso de entrada. O escalonamento é do CSS; daqui só sai o número. */
export const atraso = (delay: number) => ({ '--d': `${delay}s` }) as CSSProperties;

export const semMovimento = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Props de entrada pra elemento solto (chip, linha, dt) que não vale um
    wrapper próprio. */
export const reveal = (delay = 0, from?: 'left') => ({
  'data-reveal': 'view' as const,
  'data-from': from,
  style: atraso(delay),
});
