import { useRef, useState } from 'react';
import { HACKATHON } from '../data';
import { Reveal } from './ui';
import WorksWheel from './WorksWheel';

/* Bastidores do NASA Space Apps. Vídeo só baixa quando a pessoa aperta play
   (preload="none"), e as fotos giram numa roda 3D e abrem num <dialog> nativo: foco preso,
   Esc fecha e o fundo fica inerte sem nenhuma biblioteca. */
export default function Hackathon() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const foto = open === null ? null : HACKATHON.photos[open];

  const abrir = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };

  return (
    <div className="flow rounded-3xl border border-line bg-surface p-4 md:p-6">
      <Reveal>
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 px-1">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">Bastidores · NASA Space Apps 2026</p>
          <p className="text-sm text-mute">5 pessoas, 1 desafio da NASA, 1º de 15 projetos.</p>
        </div>
      </Reveal>

      <div className="grid gap-3 md:grid-cols-[minmax(0,300px)_1fr]">
        <Reveal className="mx-auto w-full max-w-[300px]">
          <video
            controls
            playsInline
            preload="none"
            poster={HACKATHON.video.poster}
            width={540}
            height={960}
            className="aspect-[9/16] w-full rounded-2xl bg-canvas object-cover"
            aria-label="Vídeo dos bastidores da equipe Umbra Team no NASA Space Apps Challenge 2026"
          >
            <source src={HACKATHON.video.src} type="video/mp4" />
          </video>
        </Reveal>

        <Reveal className="h-[420px] rounded-2xl border border-line bg-canvas/60 sm:h-[480px] md:h-auto md:min-h-[480px]">
          <WorksWheel items={HACKATHON.photos} label="Bastidores '26" onOpen={abrir} />
        </Reveal>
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
