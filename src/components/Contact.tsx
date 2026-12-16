import { CLOSING_TILES, LINKS, WA_ORCAMENTO, WA_RECRUTADOR } from '../data';
import ClosingTiles from './ClosingTiles';
import { reveal } from './motion';
import { Eyebrow, Reveal } from './ui';

const CHANNELS = [
  { k: 'Orçamento NexMint', v: 'WhatsApp · (16) 99401-6174', href: WA_ORCAMENTO },
  { k: 'Vagas e recrutamento', v: 'WhatsApp · falar com o Miguel', href: WA_RECRUTADOR },
  { k: 'E-mail', v: 'miguelberlese14@gmail.com', href: LINKS.email },
  { k: 'LinkedIn', v: 'in/miguel-ribas-berlese', href: LINKS.linkedin },
  { k: 'GitHub', v: 'MiguelRibasBerlese', href: LINKS.github },
  { k: 'Instagram', v: '@nexmint__', href: LINKS.instagram },
];

export default function Contact() {
  return (
    <section id="contato" className="seam relative">
      {/* Fechamento: a esfera de trabalhos gira em volta do convite. */}
      <ClosingTiles
        tiles={CLOSING_TILES}
        href={WA_ORCAMENTO}
        avatar="/miguel.webp"
        ctaLabel="Pedir orçamento"
        ctaSub="Reunião de escopo grátis"
        title={
          <h2 className="font-display text-[clamp(30px,5vw,56px)] font-medium leading-[1] tracking-[-0.045em] text-ink">
            Vamos construir <span className="text-gradient">o seu.</span>
          </h2>
        }
      />

      <div className="mx-auto max-w-[1200px] px-5 pb-20 md:px-10 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-[45fr_55fr] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Contato</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-[16ch] font-display text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.05] tracking-[-0.04em]">
                Prefere outro canal?
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-[42ch] text-base leading-[1.65] text-dim">
                Projeto para o seu negócio, vaga de estágio ou júnior, ou só uma ideia para trocar. Resposta em até um
                dia útil.
              </p>
            </Reveal>
          </div>

          <ul>
            {CHANNELS.map((c, i) => (
              <li key={c.k} {...reveal(i * 0.06)} className="border-b border-line last:border-0">
                <a
                  href={c.href}
                  target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="group relative flex min-h-14 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-5 transition-colors hover:text-accent"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                  <span className="font-mono text-xs uppercase tracking-[0.04em] text-mute transition-colors group-hover:text-accent">
                    {c.k}
                  </span>
                  <span className="flex items-center gap-2 text-sm tracking-[-0.01em] break-all">
                    {c.v}
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-line pt-8 font-mono text-xs text-mute md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Miguel Ribas Berlese</span>
          <a href={LINKS.nexmint} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition-colors hover:text-accent">
            <img src="/nexmint-logo.webp" alt="" width={800} height={107} loading="lazy" className="h-3.5 w-auto opacity-80" />
            Site feito pela NexMint Labs
          </a>
          <span>React 19 · Tailwind v4 · zero biblioteca de animação</span>
        </div>
      </div>
    </section>
  );
}
