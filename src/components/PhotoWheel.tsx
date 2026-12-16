import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import type { Slide } from '../data';
import { semMovimento } from './motion';
import { useMedia } from './useMedia';

/* Roda de fotos, no estilo do Photo Wheel (reacthive): os quadros ficam pendurados no
   arco de baixo de um círculo enorme que gira devagar sozinho. Diferente do original:
   - não sequestra a rolagem da página. O giro vem do arrastar (mouse ou dedo) e
     ganha um empurrão da própria rolagem quando a seção está na tela;
   - os quadros são 4:5 e usam miniaturas leves, mas o clique abre a foto ou o vídeo
     inteiro, sem corte e na resolução original, num visualizador com setas e teclado;
   - para ao passar o mouse num quadro, pra dar tempo de escolher. */

const thumb = (s: Slide) => (s.kind === 'video' ? s.poster : s.src).replace(/\.webp$/, '-thumb.webp');

/** Um jogo de medidas por faixa de tela, em % da largura da seção (cqw). */
const RODAS = [
  { show: 'block sm:hidden', size: 40, radius: 128, x: 50, count: 20, pad: 9 },
  { show: 'hidden sm:block lg:hidden', size: 24, radius: 112, x: 34, count: 26, pad: 8 },
  { show: 'hidden lg:block', size: 15.5, radius: 96, x: 24, count: 32, pad: 5 },
];

const DERIVA = 3.2; // % da largura por segundo

export default function PhotoWheel({ slides }: { slides: Slide[] }) {
  const secao = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [aberto, setAberto] = useState<number | null>(null);
  const arrastou = useRef(false);
  const toqueX = useRef<number | null>(null);
  // No celular a roda mostrava só pedaços de quadro: lá vira uma faixa de cartões
  // que se arrasta com o dedo, como os stories, e cada um abre no visualizador.
  const celular = useMedia('(max-width: 639.98px)');

  useEffect(() => {
    const el = secao.current;
    if (!el) return;
    const parado = semMovimento();
    const rodas = [...el.querySelectorAll<HTMLElement>('[data-wheel]')].map((w) => ({
      el: w,
      radius: Number(w.dataset.radius),
    }));
    const quadros = [...el.querySelectorAll<HTMLElement>('[data-frame]')];

    let agora = 0;
    let alvo = 0;
    let intro = parado ? 0 : -40;
    let sobre = 0;
    let visivel = false;
    let ultimo = performance.now();
    let raf = 0;
    let entrou = false;

    const desenhar = () => {
      const largura = el.clientWidth || 1;
      for (const r of rodas) {
        const graus = intro + (agora / ((r.radius / 100) * largura)) * (180 / Math.PI);
        r.el.style.transform = `rotate(${graus}deg)`;
      }
    };

    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - ultimo) / 1000);
      ultimo = t;
      if (!parado && !sobre) alvo += (DERIVA / 100) * el.clientWidth * dt;
      agora += (alvo - agora) * (1 - Math.exp(-dt * 5));
      if (entrou) intro += (0 - intro) * (1 - Math.exp(-dt * 1.6));
      desenhar();
      raf = visivel ? requestAnimationFrame(tick) : 0;
    };
    const acordar = () => {
      if (!raf && visivel) {
        ultimo = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    const empurrar = (d: number) => {
      alvo += d;
      if (parado) {
        agora = alvo;
        desenhar();
      }
      acordar();
    };

    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      if (visivel && !entrou) {
        entrou = true;
        el.setAttribute('data-in', '');
      }
      acordar();
    });
    io.observe(el);

    // Rolagem da página dá um empurrão na roda, sem impedir a rolagem.
    let y = scrollY;
    const onScroll = () => {
      const d = scrollY - y;
      y = scrollY;
      if (visivel) empurrar(d * 0.5);
    };
    addEventListener('scroll', onScroll, { passive: true });

    // Arrastar: só o eixo horizontal gira; o vertical continua rolando a página.
    let px = 0;
    let inicio = 0;
    let segurando = false;
    const down = (e: PointerEvent) => {
      segurando = true;
      px = e.clientX;
      inicio = e.clientX;
      arrastou.current = false;
    };
    const move = (e: PointerEvent) => {
      if (!segurando) return;
      const dx = e.clientX - px;
      px = e.clientX;
      if (Math.abs(e.clientX - inicio) > 6) arrastou.current = true;
      empurrar(-dx * 1.4);
    };
    const up = () => {
      segurando = false;
    };
    el.addEventListener('pointerdown', down);
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);

    const entra = () => {
      sobre++;
    };
    const sai = () => {
      sobre = Math.max(0, sobre - 1);
      acordar();
    };
    quadros.forEach((q) => {
      q.addEventListener('pointerenter', entra);
      q.addEventListener('pointerleave', sai);
    });

    const ro = new ResizeObserver(desenhar);
    ro.observe(el);
    desenhar();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener('scroll', onScroll);
      el.removeEventListener('pointerdown', down);
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
      quadros.forEach((q) => {
        q.removeEventListener('pointerenter', entra);
        q.removeEventListener('pointerleave', sai);
      });
    };
  }, [celular]);

  const abrir = (i: number) => {
    if (arrastou.current) return;
    setAberto(i);
    dialog.current?.showModal();
  };
  const passar = (d: number) => setAberto((i) => (i === null ? i : (i + d + slides.length) % slides.length));
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') passar(1);
    if (e.key === 'ArrowLeft') passar(-1);
  };

  useEffect(() => {
    if (aberto === null) video.current?.pause();
  }, [aberto]);

  const atual = aberto === null ? null : slides[aberto];

  const visualizador = (
      <dialog
        ref={dialog}
        onClose={() => setAberto(null)}
        onKeyDown={onKey}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onTouchStart={(e) => (toqueX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (toqueX.current === null) return;
          const dx = e.changedTouches[0].clientX - toqueX.current;
          toqueX.current = null;
          if (Math.abs(dx) > 50) passar(dx < 0 ? 1 : -1);
        }}
        aria-label={atual ? atual.title : 'Visualizador'}
        className="viewer m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-canvas/95 backdrop:backdrop-blur-md"
      >
        {atual && aberto !== null && (
          <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 px-4 py-6 md:px-20">
            <div className="pointer-events-auto flex w-full max-w-[1100px] items-center justify-between text-sm">
              <p className="font-mono text-xs text-dim">
                {aberto + 1} / {slides.length}
              </p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="rounded-full border border-line px-4 py-2 text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Fechar
              </button>
            </div>

            <div className="pointer-events-auto relative flex min-h-0 flex-1 items-center justify-center">
              {atual.kind === 'video' ? (
                <video
                  ref={video}
                  key={atual.src}
                  controls
                  autoPlay
                  playsInline
                  poster={atual.poster}
                  width={atual.w}
                  height={atual.h}
                  className="h-full max-h-[78dvh] w-auto rounded-xl bg-surface"
                >
                  <source src={atual.src} type="video/mp4" />
                </video>
              ) : (
                <img
                  key={atual.src}
                  src={atual.src}
                  alt={atual.alt}
                  width={atual.w}
                  height={atual.h}
                  className="max-h-[78dvh] w-auto max-w-full rounded-xl object-contain"
                />
              )}
            </div>

            <div className="pointer-events-auto flex w-full max-w-[1100px] items-center gap-4">
              <button type="button" onClick={() => passar(-1)} aria-label="Anterior" className="viewer__nav">
                ←
              </button>
              <p className="min-w-0 flex-1 text-center text-[15px] leading-snug text-dim">
                <span className="font-medium text-ink">{atual.title}.</span> {atual.caption}
              </p>
              <button type="button" onClick={() => passar(1)} aria-label="Próxima" className="viewer__nav">
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
  );

  if (celular) {
    return (
      <>
        <section aria-label="Fotos e vídeo dos bastidores" className="py-16">
          <div className="px-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Bastidores</p>
            <h2 className="mt-4 max-w-[18ch] font-display text-[clamp(28px,8vw,40px)] leading-[1.05] tracking-[-0.02em] text-ink">
              Dois dias de maratona, do código ao pódio.
            </h2>
            <p className="mt-3 text-sm text-mute">Deslize para o lado. Toque numa foto para ver inteira.</p>
          </div>
          <ul className="strip mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 pb-2 [scrollbar-width:none]">
            {slides.map((s, i) => (
              <li key={s.src} className="strip__item w-[68vw] max-w-[300px] shrink-0 snap-start scroll-ml-5" style={{ '--n': i } as CSSProperties}>
                <button
                  type="button"
                  onClick={() => {
                    setAberto(i);
                    dialog.current?.showModal();
                  }}
                  aria-label={`Ver em tamanho real: ${s.title}`}
                  className="relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface ring-1 ring-line active:scale-[0.98] transition-transform"
                >
                  <img src={thumb(s)} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                  {s.kind === 'video' && (
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid size-12 place-items-center rounded-full bg-canvas/70 text-ink ring-1 ring-ink/30 backdrop-blur-sm">
                        <svg viewBox="0 0 16 16" className="ml-0.5 size-4" aria-hidden>
                          <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                        </svg>
                      </span>
                    </span>
                  )}
                </button>
                <p className="mt-3 text-sm font-medium text-ink">{s.title}</p>
                <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-mute">{s.caption}</p>
              </li>
            ))}
            <li aria-hidden className="w-1 shrink-0" />
          </ul>
        </section>
        {visualizador}
      </>
    );
  }

  return (
    <>
      <section
        ref={secao}
        aria-label="Fotos e vídeo dos bastidores. Arraste para girar e clique para ver em tamanho real."
        className="wheel relative h-[600px] sm:h-[min(92svh,860px)] sm:min-h-[620px] select-none overflow-hidden [container-type:inline-size]"
        style={{ touchAction: 'pan-y' }}
      >
        <div className="pointer-events-none relative z-10 mx-auto max-w-[1280px] px-5 pt-16 md:px-10 md:pt-24">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Bastidores</p>
          <h2 className="mt-4 max-w-[18ch] font-display text-[clamp(30px,4.4vw,52px)] leading-[1.05] tracking-[-0.02em] text-ink">
            Dois dias de maratona, do código ao pódio.
          </h2>
          <p className="mt-4 text-sm text-mute">Arraste para girar. Toque numa foto para ver inteira.</p>
        </div>

        {RODAS.map((r) => {
          const passo = 360 / r.count;
          return (
            <div key={r.show} className={`pointer-events-none absolute inset-0 ${r.show}`}>
              <div
                data-wheel
                data-radius={r.radius}
                className="absolute will-change-transform"
                style={{ left: `${r.x}cqw`, bottom: `calc(${r.pad}svh + ${r.size * 0.625 + r.radius}cqw)` }}
              >
                {Array.from({ length: r.count }, (_, g) => {
                  const i = g % slides.length;
                  const s = slides[i];
                  const unico = g < slides.length;
                  return (
                    <div
                      key={g}
                      className="absolute top-0 left-0 aspect-[4/5] origin-top-left"
                      style={{
                        width: `${r.size}cqw`,
                        transform: `rotate(${(-g * passo).toFixed(3)}deg) translateY(${r.radius}cqw) translate(-50%, -50%)`,
                      }}
                    >
                      <button
                        type="button"
                        data-frame
                        tabIndex={unico ? 0 : -1}
                        aria-hidden={unico ? undefined : true}
                        aria-label={unico ? `Ver em tamanho real: ${s.title}` : undefined}
                        onClick={() => abrir(i)}
                        className="wheel__frame pointer-events-auto group relative block size-full overflow-hidden rounded-lg bg-surface ring-1 ring-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        style={{ '--n': Math.min(g, 12) } as CSSProperties}
                      >
                        <img
                          src={thumb(s)}
                          alt=""
                          draggable={false}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.06]"
                        />
                        {s.kind === 'video' && (
                          <span className="absolute inset-0 grid place-items-center">
                            <span className="grid size-12 place-items-center rounded-full bg-canvas/70 text-ink ring-1 ring-ink/30 backdrop-blur-sm">
                              <svg viewBox="0 0 16 16" className="ml-0.5 size-4" aria-hidden>
                                <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                              </svg>
                            </span>
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {visualizador}
    </>
  );
}
