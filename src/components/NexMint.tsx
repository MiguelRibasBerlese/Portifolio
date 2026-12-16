import { LINKS, OFFER, PROCESS, WA_ORCAMENTO } from '../data';
import Connections from './Connections';
import { reveal } from './motion';
import { Eyebrow, Reveal, SplitWords } from './ui';

/* A vitrine comercial. Mesmo tom dos Reels: preço como informação, sem
   "chama no direct" gritado. Quem chegou pelo portfólio já confia no dev;
   aqui ele descobre que pode contratar. */
export default function NexMint() {
  return (
    <section id="nexmint" className="seam relative isolate overflow-x-clip">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-[480px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(0_184_170/0.12),transparent)] blur-3xl"
      />
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <img
              src="/nexmint-logo.webp"
              alt="NexMint Labs"
              width={800}
              height={107}
              loading="lazy"
              className="h-6 w-auto md:h-7"
            />
            <span className="font-mono text-xs text-mute">empresa que eu co-fundei, em Ribeirão Preto</span>
          </div>
          <Eyebrow>Precisa de um site?</Eyebrow>
        </Reveal>

        <div className="mb-14 grid gap-8 lg:grid-cols-[60fr_40fr] lg:items-end">
          <h2
            aria-label="Seu negócio merece um site que trabalha por você."
            className="max-w-[16ch] text-[clamp(36px,6vw,68px)] font-medium leading-[1] tracking-[-0.045em]"
          >
            <SplitWords text="Seu negócio merece um site" stagger={0.05} />
            <span className="text-accent">
              <SplitWords text="que trabalha por você." delay={0.3} stagger={0.05} />
            </span>
          </h2>
          <Reveal delay={0.2}>
            <p className="max-w-[46ch] text-base leading-[1.7] text-dim">
              A NexMint Labs cria sites, sistemas e automações sob medida para pequenas e médias empresas. Com o mesmo
              cuidado técnico dos projetos acima, e com o preço aparecendo antes da reunião.
            </p>
          </Reveal>
        </div>

        <Connections />

        {/* Oferta */}
        <ul className="mb-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {OFFER.map((o, i) => (
            <li key={o.k} {...reveal(i * 0.06)} className="group bg-surface p-6 transition-colors duration-500 hover:bg-surface-hi">
              <span aria-hidden className="mb-6 block h-px w-8 bg-accent/60 transition-all duration-500 group-hover:w-14 group-hover:bg-accent" />
              <p className="mb-2 font-display text-xl font-medium tracking-[-0.02em] text-ink">{o.k}</p>
              <p className="text-sm leading-[1.6] text-dim">{o.v}</p>
            </li>
          ))}
        </ul>

        {/* Processo */}
        <Reveal>
          <h3 className="mb-8 font-mono text-xs uppercase tracking-[0.08em] text-mute">Como funciona</h3>
        </Reveal>
        <ol className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {PROCESS.map((p, i) => (
            <li key={p.step} {...reveal(i * 0.07)} className="relative border-t border-line pt-5">
              <span aria-hidden className="absolute -top-px left-0 h-px w-10 bg-accent" />
              <p className="mb-2 font-display text-lg font-medium tracking-[-0.01em]">{p.step}</p>
              <p className="text-sm leading-[1.6] text-dim">{p.text}</p>
            </li>
          ))}
        </ol>

        {/* Chamada final */}
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[28px] border border-accent/30 bg-[linear-gradient(135deg,rgb(0_184_170/0.18),rgb(10_110_92/0.08)_45%,transparent)] p-8 md:p-12">
            <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10 opacity-60" />
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-accent">Reunião de escopo grátis</p>
                <p className="max-w-[24ch] font-display text-[clamp(28px,4vw,44px)] font-medium leading-[1.05] tracking-[-0.035em]">
                  Me conta o que o seu negócio precisa.
                </p>
                <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.65] text-dim">
                  Resposta em até um dia útil. Você sai da conversa com escopo, prazo e preço, mesmo que decida não
                  fechar.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={WA_ORCAMENTO}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 font-medium text-canvas transition-colors hover:bg-accent-hi"
                  >
                    Pedir orçamento no WhatsApp <span aria-hidden>→</span>
                  </a>
                <div className="flex gap-3">
                  <a
                    href={LINKS.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-canvas/60 px-5 py-3 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Instagram <span aria-hidden>↗</span>
                  </a>
                  <a
                    href={LINKS.nexmint}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-canvas/60 px-5 py-3 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    nexmintlab.com <span aria-hidden>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
