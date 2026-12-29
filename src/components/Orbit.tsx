import { wa } from '../data';
import { reveal } from './motion';

const WA_ORBIT = wa('Oi, Miguel! Vi o Orbit no seu portfólio e quero ser avisado quando abrir.');

/* Chamada do Orbit, o próximo produto. Usa a marca do próprio Orbit (ameixa e
   sol) e não a do portfólio, para ficar claro que é outro produto. Sem data:
   só "em breve". O satélite dá a volta em 1,4 s, como pede o guia da
   marca, e para com "reduzir movimento". */
function Simbolo() {
  return (
    <svg viewBox="-6 -6 112 112" aria-hidden className="orbit-simbolo size-full">
      <g>
        <path
          fill="#FFFFFF"
          d="M77.786 21.226A40 40 0 1 1 22.214 21.226A6.896 6.896 0 0 1 32.399 30.484A22.5 22.5 0 1 0 67.601 30.484A6.896 6.896 0 0 1 77.786 21.226Z"
        />
        <circle cx="50" cy="10.5" r="14.5" fill="#FFC629" />
      </g>
    </svg>
  );
}

export default function Orbit() {
  return (
    <section id="orbit" aria-labelledby="orbit-titulo" className="mx-auto max-w-[1200px] px-5 pb-20 md:px-10 md:pb-28">
      <div
        {...reveal()}
        className="relative grid items-center gap-10 overflow-hidden rounded-[24px] bg-[#3d1152] p-7 text-white sm:p-10 md:grid-cols-[minmax(0,1fr)_auto] md:gap-14 md:p-14"
      >
        <span aria-hidden className="pointer-events-none absolute -right-28 -top-28 size-80 rounded-full border border-white/10" />
        <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full border border-white/10" />

        <div className="relative">
          <div className="flex flex-wrap items-center gap-4">
            <img src="/orbit/orbit-logo.svg" alt="Orbit" width={338} height={118} className="h-10 w-auto sm:h-12" />
            <span className="rounded-full bg-[#ffc629] px-3.5 py-1 text-[13px] font-semibold text-[#3d1152]">Em breve...</span>
          </div>

          <h2
            id="orbit-titulo"
            className="mt-7 max-w-[16ch] font-display text-[clamp(30px,4.4vw,50px)] font-medium leading-[1.04] tracking-[-0.04em]"
          >
            As vagas giram em volta de você.
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.65] text-[#e6d9ee]">
            Meu próximo produto. O Orbit junta vagas de vários sites num lugar só, dá uma nota para cada uma dizendo o porquê
            e leva direto para a página da vaga. Em vez de abrir 50, você abre as 3 que fazem sentido.
          </p>

          <a
            href={WA_ORBIT}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 text-[15px] font-medium text-[#3d1152] transition-colors hover:bg-[#ffc629] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            Quero ser avisado
            <span aria-hidden>→</span>
          </a>
        </div>

        <div className="relative mx-auto size-40 sm:size-52 md:size-64">
          <Simbolo />
        </div>
      </div>
    </section>
  );
}
