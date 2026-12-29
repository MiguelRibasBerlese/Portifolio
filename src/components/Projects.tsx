import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CASES, type Case } from '../data';
import { reveal, semMovimento } from './motion';
import { useCompacto } from './useMedia';
import { Eyebrow, Reveal, SplitWords } from './ui';

function Row({ label, children }: { label: string; children: string }) {
  return (
    <div className="grid gap-1.5 py-4 sm:grid-cols-[110px_1fr] sm:gap-6">
      <dt className="pt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute">{label}</dt>
      <dd className="text-[15px] leading-[1.7] text-dim">{children}</dd>
    </div>
  );
}

/* Vídeo e fotos do case. O vídeo só toca (mudo, em loop) quando aparece na
   tela, e com movimento reduzido fica parado com os controles à mostra. Cada
   foto diz se é da LAN de verdade ou uma tela de demonstração. */
function CaseMedia({ media }: { media: NonNullable<Case['media']> }) {
  const video = useRef<HTMLVideoElement>(null);
  const [parado] = useState(semMovimento);

  useEffect(() => {
    const v = video.current;
    if (!v || parado) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) void v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [parado]);

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
      <video
        ref={video}
        src={media.video}
        poster={media.poster}
        muted
        loop
        playsInline
        preload="none"
        controls={parado}
        aria-label="Vídeo curto do sistema: telão, transmissão e animação de MVP"
        className="aspect-square w-full rounded-xl border border-line bg-canvas object-cover"
      />
      <div className="grid grid-rows-2 gap-2.5 sm:gap-3">
        {media.fotos.map((f) => (
          <figure key={f.src} className="relative min-h-0 overflow-hidden rounded-xl border border-line bg-canvas">
            <img src={f.src} alt={f.alt} loading="lazy" decoding="async" width={960} height={540} className="size-full object-cover" />
            <figcaption className="absolute bottom-1.5 left-1.5 rounded-full bg-canvas/80 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-dim backdrop-blur-sm">
              {f.nota}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* Leitura guiada pela rolagem: à esquerda, os nomes dos projetos ficam fixos
   e grandes, e o que está em leitura acende. À direita, cada case abre como um
   card (a moldura se desenha de cima para baixo) quando chega ao meio da tela,
   e os que já passaram ou ainda vêm ficam apagados. Clicar num nome leva ao
   case. No celular, o nome vai em cima de cada case. */
function CaseList() {
  const [ativo, setAtivo] = useState(0);
  const [abertos, setAbertos] = useState<Set<number>>(() => new Set([0]));
  const blocos = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          const i = Number((e.target as HTMLElement).dataset.i);
          setAtivo(i);
          setAbertos((s) => (s.has(i) ? s : new Set(s).add(i)));
        }
      },
      { rootMargin: '-42% 0px -42% 0px' },
    );
    blocos.current.forEach((b) => b && io.observe(b));
    return () => io.disconnect();
  }, []);

  const ir = (i: number) =>
    blocos.current[i]?.scrollIntoView({ behavior: semMovimento() ? 'auto' : 'smooth', block: 'center' });

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <nav aria-label="Projetos" className="hidden lg:block">
        <ol className="sticky top-[18vh] space-y-1">
          {CASES.map((c, i) => {
            const on = ativo === i;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-current={on ? 'true' : undefined}
                  onClick={() => ir(i)}
                  className="group flex w-full items-baseline gap-4 py-1.5 text-left"
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums transition-colors duration-500 ${on ? 'text-accent' : 'text-mute/60'}`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`font-display text-[clamp(40px,4.6vw,68px)] font-medium leading-[1] tracking-[-0.05em] transition-[color,opacity,transform] duration-500 ease-[var(--ease-expo)] ${
                      on ? 'translate-x-2 text-ink' : 'text-ink/20 group-hover:text-ink/45'
                    }`}
                  >
                    {c.name.split(' ')[0]}
                    {on && <span className="text-accent">.</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <ul className="space-y-6 lg:space-y-[18vh] lg:py-[8vh]">
        {CASES.map((c, i) => {
          const on = ativo === i;
          const aberto = abertos.has(i);
          return (
            <li
              key={c.id}
              id={`projeto-${c.id}`}
              data-i={i}
              ref={(el) => void (blocos.current[i] = el)}
              data-aberto={aberto ? '' : undefined}
              className={`case-card scroll-mt-28 transition-opacity duration-500 ${on ? 'opacity-100' : 'lg:opacity-40'}`}
            >
              <article
                className={`rounded-2xl border bg-surface/50 p-6 transition-colors duration-500 md:p-9 ${
                  on ? 'border-accent/40' : 'border-line'
                }`}
              >
                <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="font-display text-[clamp(32px,8vw,44px)] font-medium leading-none tracking-[-0.045em] text-ink lg:sr-only">
                    {c.name.split(' ')[0]}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{c.status}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{c.kind}</p>
                </header>

                <p className="case-card__in mt-5 max-w-[30ch] font-display text-[clamp(22px,2.2vw,28px)] font-medium leading-[1.15] tracking-[-0.03em] text-ink">
                  {c.headline}
                </p>

                <div className="case-card__in mt-7 flex items-baseline gap-4 border-y border-line/70 py-5" style={{ '--d': '0.08s' } as CSSProperties}>
                  <p className="font-display text-[clamp(34px,3.4vw,44px)] font-medium leading-[0.9] tracking-[-0.045em] text-accent-hi">
                    {c.figure.k}
                  </p>
                  <p className="max-w-[28ch] text-[13px] leading-snug text-mute">{c.figure.v}</p>
                </div>

                {c.media && (
                  <div className="case-card__in mt-6" style={{ '--d': '0.12s' } as CSSProperties}>
                    <CaseMedia media={c.media} />
                  </div>
                )}

                <dl className="case-card__in divide-y divide-line/70 border-b border-line/70" style={{ '--d': '0.16s' } as CSSProperties}>
                  <Row label="Problema">{c.problem}</Row>
                  <Row label="O que eu fiz">{c.role}</Row>
                  <Row label="Resultado">{c.result}</Row>
                </dl>

                <div className="case-card__in mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4" style={{ '--d': '0.24s' } as CSSProperties}>
                  <p className="font-mono text-[12px] leading-relaxed text-mute">
                    <span className="sr-only">Tecnologias: </span>
                    {c.stack.join('  /  ')}
                  </p>
                  {c.page && (
                    <a
                      href={c.page}
                      className="group/cta inline-flex items-center gap-3 rounded-full border border-accent/50 px-5 py-2.5 text-sm text-ink transition-colors hover:bg-accent hover:text-canvas"
                    >
                      Ver o case completo, com fotos e vídeo
                      <span aria-hidden className="transition-transform group-hover/cta:translate-x-1">→</span>
                    </a>
                  )}
                  {c.links.length > 0 && (
                    <div className="flex flex-wrap gap-x-5 gap-y-2">
                      {c.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-ink underline decoration-line underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
                        >
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* Versão de toque (celular e tablet em pé): os cases empilhados abertos viravam
   uma rolagem enorme. Aqui cada case é um cartão curto com o nome, a promessa e
   o número; tocar abre o resto ali mesmo. Abre um por vez, e o primeiro já vem
   aberto para mostrar que dá para abrir. */
function CaseListToque() {
  const [aberto, setAberto] = useState(0);

  return (
    <ul className="space-y-3">
      {CASES.map((c, i) => {
        const on = aberto === i;
        return (
          <li key={c.id} id={`projeto-${c.id}`} {...reveal(i * 0.04)} className="scroll-mt-24">
            <article className={`rounded-2xl border bg-surface/50 transition-colors duration-300 ${on ? 'border-accent/40' : 'border-line'}`}>
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`case-${c.id}`}
                  onClick={() => setAberto(on ? -1 : i)}
                  className="grid w-full grid-cols-[1fr_auto] items-start gap-x-4 gap-y-3 p-5 text-left sm:p-7"
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent">{c.status}</span>
                    <span className="mt-2 block font-display text-[clamp(30px,8.5vw,44px)] font-medium leading-none tracking-[-0.045em] text-ink">
                      {c.name.split(' ')[0]}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={`mt-1 grid size-11 shrink-0 place-items-center rounded-full border text-lg transition-all duration-300 ${
                      on ? 'rotate-45 border-accent text-accent' : 'border-line text-dim'
                    }`}
                  >
                    +
                  </span>
                  <span className="col-span-2 text-[15px] leading-snug text-dim">{c.headline}</span>
                  <span className="col-span-2 flex items-baseline gap-3 border-t border-line/70 pt-3">
                    <span className="font-display text-[26px] font-medium leading-none tracking-[-0.04em] text-accent-hi">{c.figure.k}</span>
                    <span className="text-[12.5px] leading-snug text-mute">{c.figure.v}</span>
                  </span>
                </button>
              </h3>

              <div
                id={`case-${c.id}`}
                className={`grid transition-[grid-template-rows] duration-500 ease-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="overflow-hidden" inert={!on}>
                  <div className="px-5 pb-6 sm:px-7 sm:pb-8">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute">{c.kind}</p>
                    {c.media && (
                      <div className="mt-3">
                        <CaseMedia media={c.media} />
                      </div>
                    )}
                    <dl className="mt-2 divide-y divide-line/70 border-y border-line/70">
                      <Row label="Problema">{c.problem}</Row>
                      <Row label="O que eu fiz">{c.role}</Row>
                      <Row label="Resultado">{c.result}</Row>
                    </dl>
                    <p className="mt-4 font-mono text-[12px] leading-relaxed text-mute">
                      <span className="sr-only">Tecnologias: </span>
                      {c.stack.join('  /  ')}
                    </p>
                    {c.page && (
                      <a
                        href={c.page}
                        className="mt-5 flex min-h-12 items-center justify-between gap-3 rounded-full border border-accent/50 px-5 text-sm text-ink active:bg-accent active:text-canvas"
                      >
                        Ver o case completo, com fotos e vídeo
                        <span aria-hidden>→</span>
                      </a>
                    )}
                    {c.links.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-x-5">
                        {c.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-11 items-center text-sm text-ink underline decoration-line underline-offset-[6px]"
                          >
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

export default function Projects() {
  const toque = useCompacto();
  return (
    <section id="projetos" className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
      <Reveal>
        <Eyebrow>Trabalho selecionado</Eyebrow>
      </Reveal>
      <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <h2
          aria-label="Produtos em produção, não protótipos."
          className="max-w-[18ch] text-[clamp(34px,5.4vw,56px)] font-medium leading-[1.02] tracking-[-0.04em]"
        >
          <SplitWords text="Produtos em produção," stagger={0.06} />
          <span className="text-mute">
            <SplitWords text="não protótipos." delay={0.25} stagger={0.06} />
          </span>
        </h2>
        <Reveal delay={0.2}>
          <p className="max-w-[40ch] text-sm leading-[1.6] text-dim">
            {toque
              ? 'Toque num projeto para abrir o case: o problema, o que eu fiz e o que mudou depois.'
              : 'Role para abrir cada case: o problema, o que eu fiz e o que mudou depois.'}
          </p>
        </Reveal>
      </div>

      {toque ? <CaseListToque /> : <CaseList />}
    </section>
  );
}
