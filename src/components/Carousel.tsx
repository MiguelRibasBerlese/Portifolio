import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Slide } from '../data';
import { semMovimento } from './motion';

/* Carrossel no jeito de um post do Instagram: moldura 4:5 fixa, arrasta com o dedo
   (scroll-snap nativo, sem biblioteca), setas no desktop, pontinhos e contador.
   Foto em pé, deitada ou story cabe inteira: a mídia fica "contain" sobre uma cópia
   desfocada dela mesma, então nada é cortado e não sobra faixa preta.
   O vídeo só baixa quando a pessoa aperta play e pausa sozinho ao trocar de slide. */

export default function Carousel({ slides, label }: { slides: Slide[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const go = useCallback((n: number) => {
    const el = track.current;
    if (!el) return;
    const alvo = Math.max(0, Math.min(total - 1, n));
    el.scrollTo({ left: alvo * el.clientWidth, behavior: semMovimento() ? 'auto' : 'smooth' });
  }, [total]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const medir = () => {
      raf = 0;
      setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(medir);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    videos.current.forEach((v, n) => {
      if (v && n !== index && !v.paused) v.pause();
    });
  }, [index]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    }
  };

  const atual = slides[index] ?? slides[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,460px)_1fr] lg:items-center lg:gap-16">
      <div className="mx-auto w-full max-w-[460px]">
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="flex items-center gap-3 px-4 py-3">
            <img src="/umbraview/avatar.webp" alt="" width={32} height={32} className="size-8 rounded-full object-cover ring-1 ring-line" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-medium text-ink">umbra.team</p>
              <p className="truncate text-xs text-mute">NASA Space Apps · Ribeirão Preto</p>
            </div>
            <p className="ml-auto rounded-full bg-canvas/70 px-2.5 py-1 font-mono text-[11px] text-dim" aria-hidden>
              {index + 1}/{total}
            </p>
          </div>

          <div className="relative">
            <div
              ref={track}
              tabIndex={0}
              onKeyDown={onKey}
              role="region"
              aria-roledescription="carrossel"
              aria-label={`${label}. Use as setas do teclado para navegar.`}
              className="carousel flex aspect-[4/5] snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              {slides.map((s, n) => (
                <div
                  key={s.src}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${n + 1} de ${total}: ${s.title}`}
                  className="relative h-full w-full shrink-0 snap-center snap-always overflow-hidden bg-canvas"
                >
                  <img
                    src={s.kind === 'video' ? s.poster : s.src}
                    alt=""
                    aria-hidden
                    loading={n < 2 ? 'eager' : 'lazy'}
                    className="absolute inset-0 size-full scale-125 object-cover opacity-45 blur-2xl"
                  />
                  {s.kind === 'video' ? (
                    <video
                      ref={(v) => {
                        videos.current[n] = v;
                      }}
                      controls
                      playsInline
                      preload="none"
                      poster={s.poster}
                      width={s.w}
                      height={s.h}
                      className="relative size-full object-contain"
                      aria-label="Vídeo dos bastidores da Umbra Team no NASA Space Apps Challenge 2026"
                    >
                      <source src={s.src} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={s.src}
                      alt={s.alt}
                      width={s.w}
                      height={s.h}
                      loading={n < 2 ? 'eager' : 'lazy'}
                      draggable={false}
                      className="relative size-full object-contain"
                    />
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label="Slide anterior"
              className="carousel__arrow left-3"
            >
              <svg viewBox="0 0 16 16" aria-hidden className="size-4">
                <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              disabled={index === total - 1}
              aria-label="Próximo slide"
              className="carousel__arrow right-3"
            >
              <svg viewBox="0 0 16 16" aria-hidden className="size-4">
                <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="flex justify-center gap-1.5 py-3.5" aria-hidden>
            {slides.map((s, n) => (
              <span
                key={s.src}
                className={`h-1.5 rounded-full transition-all duration-300 ${n === index ? 'w-4 bg-accent' : 'w-1.5 bg-mute/50'}`}
              />
            ))}
          </div>
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-dim" aria-live="polite">
          <span className="font-medium text-ink">{atual.title}.</span> {atual.caption}
        </p>
      </div>

      <ol className="hidden border-t border-line lg:block">
        {slides.map((s, n) => (
          <li key={s.src} className="border-b border-line">
            <button
              type="button"
              onClick={() => go(n)}
              aria-current={n === index ? 'true' : undefined}
              className="group flex w-full items-baseline gap-5 py-4 text-left"
            >
              <span className={`font-mono text-xs transition-colors ${n === index ? 'text-accent' : 'text-mute'}`}>
                {String(n + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0">
                <span
                  className={`block font-display text-lg transition-colors ${
                    n === index ? 'text-ink' : 'text-dim group-hover:text-ink'
                  }`}
                >
                  {s.title}
                  {s.kind === 'video' && <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">vídeo</span>}
                </span>
                <span
                  className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-expo)] ${
                    n === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <span className="overflow-hidden text-sm text-mute">{s.caption}</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
