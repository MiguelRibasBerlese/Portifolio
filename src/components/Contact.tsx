import { CLOSING_TILES, WA_ORCAMENTO } from '../data';
import ClosingTiles from './ClosingTiles';
import ContactCards from './ContactCards';
import { Eyebrow, Reveal } from './ui';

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

      <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-16 md:px-10 md:pb-32 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Contato</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-[18ch] font-display text-[clamp(28px,3.6vw,44px)] font-medium leading-[1.05] tracking-[-0.04em]">
                Prefere outro canal?
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-[46ch] text-base leading-[1.65] text-dim">
                Projeto para o seu negócio, vaga de estágio ou júnior, ou só uma ideia para trocar. Resposta em até um
                dia útil.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <ContactCards />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
