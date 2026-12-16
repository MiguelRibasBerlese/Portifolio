import { useRef, useState } from 'react';
import { HACKATHON } from '../data';
import { Reveal } from './ui';

/* Bastidores do NASA Space Apps. Vídeo só baixa quando a pessoa aperta play
   (preload="none"), e as fotos ficam numa grade e abrem num <dialog> nativo: foco preso,
   Esc fecha e o fundo fica inerte sem nenhuma biblioteca. */
/** A foto deitada (pausa) fecha a grade ocupando duas colunas. */
const ORDEM = [0, 1, 3, 4, 2];

export default function Hackathon() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const foto = open === null ? null : HACKATHON.photos[open];

  const abrir = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };

  return (
    <div className="mt-20 md:mt-28">
      <Reveal>
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Bastidores · NASA Space Apps 2026</p>
          <p className="text-sm text-mute">5 pessoas, 1 desafio da NASA, 1º de 15 projetos.</p>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        <Reveal className="col-span-2 row-span-2 sm:col-span-1 lg:col-span-1">
          <video
            controls
            playsInline
            preload="none"
            poster={HACKATHON.video.poster}
            width={540}
            height={960}
            className="aspect-[9/16] size-full rounded-xl bg-surface object-cover"
            aria-label="Vídeo dos bastidores da equipe Umbra Team no NASA Space Apps Challenge 2026"
          >
            <source src={HACKATHON.video.src} type="video/mp4" />
          </video>
        </Reveal>
        {ORDEM.map((i, n) => {
          const p = HACKATHON.photos[i];
          const largo = n === ORDEM.length - 1;
          return (
          <Reveal key={p.src} delay={n * 0.05} className={largo ? 'col-span-2' : ''}>
            <figure>
              <button
                type="button"
                onClick={() => abrir(i)}
                className="group block w-full overflow-hidden rounded-xl bg-surface focus-visible:outline-2 focus-visible:outline-accent"
                aria-label={`Ampliar: ${p.title}`}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                    largo ? 'aspect-[8/5]' : 'aspect-[4/5]'
                  }`}
                />
              </button>
              <figcaption className="mt-2 text-[13px] text-mute">{p.title}</figcaption>
            </figure>
          </Reveal>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[92dvh] max-w-[min(92vw,1100px)] overflow-visible bg-transparent p-0 backdrop:bg-canvas/90 backdrop:backdrop-blur-sm"
      >
        {foto && (
          <figure className="relative">
            <img
              src={foto.src}
              alt={foto.alt}
              className="max-h-[84dvh] w-auto rounded-2xl object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-dim">{foto.alt}</figcaption>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="absolute -top-3 -right-3 grid size-10 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
              aria-label="Fechar foto"
            >
              ✕
            </button>
          </figure>
        )}
      </dialog>
    </div>
  );
}
