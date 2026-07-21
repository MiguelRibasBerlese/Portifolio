import { useEffect, useRef } from 'react';

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';

const KEYFRAMES = {
  sep: [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
  case: [
    { opacity: 0, transform: 'translateX(-40px)' },
    { opacity: 1, transform: 'none' },
  ],
};

const OPTIONS = {
  sep: { duration: 800, easing: 'ease-out' },
  case: { duration: 700, easing: EASE },
};

export function useRevealOnScroll(kind) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          entry.target.animate(KEYFRAMES[kind], OPTIONS[kind]);
        });
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [kind]);

  return ref;
}
