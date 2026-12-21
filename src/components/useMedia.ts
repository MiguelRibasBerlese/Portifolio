import { useSyncExternalStore } from 'react';

/** Acompanha uma media query. Serve para trocar um componente pesado por uma
    versão própria de celular ou tablet, em vez de só espremer o layout. */
export function useMedia(query: string, fallback = false) {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(query);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => matchMedia(query).matches,
    () => fallback,
  );
}

/** Abaixo de 1024 px (celular e tablet em pé) o site usa as versões de toque. */
export const useCompacto = () => useMedia('(max-width: 1023.98px)');
