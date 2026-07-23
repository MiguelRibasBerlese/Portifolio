import { Eyebrow, Magnetic, Reveal, reveal, SplitWords } from './ui';

const CHANNELS = [
  { k: 'Projetos e orçamento', v: 'WhatsApp — (16) 99401-6174', href: 'https://wa.me/5516994016174' },
  { k: 'E-mail', v: 'miguelberlese14@gmail.com', href: 'mailto:miguelberlese14@gmail.com' },
  { k: 'Código', v: 'github.com/MiguelRibasBerlese', href: 'https://github.com/MiguelRibasBerlese' },
  { k: 'Rede', v: 'linkedin.com/in/miguel-ribas-berlese', href: 'https://linkedin.com/in/miguel-ribas-berlese-2927b0339' },
  { k: 'Empresa', v: 'nexmintlab.com', href: 'https://nexmintlab.com' },
];

export default function Contact() {
  return (
    <footer id="contato" className="border-t border-surface">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        {/* Resend: sem formulário — endereços diretos e rotulados. */}
        <div className="grid gap-12 md:grid-cols-[45fr_55fr] md:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Contato</Eyebrow>
            </Reveal>
            <h2
              aria-label="Vamos construir alguma coisa."
              className="max-w-[14ch] text-[clamp(32px,5vw,48px)] font-medium leading-[1.1] tracking-[-0.03em]"
            >
              <SplitWords text="Vamos construir alguma coisa." stagger={0.06} />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-[42ch] text-base leading-[1.6] text-dim">
                Aberto para projetos sob medida, consultoria de arquitetura e parcerias. Resposta em até um dia útil.
              </p>
              <Magnetic>
                <a
                  href="https://wa.me/5516994016174"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-block rounded bg-accent px-5 py-3 text-sm text-canvas transition-opacity hover:opacity-85"
                >
                  Chamar no WhatsApp
                </a>
              </Magnetic>
            </Reveal>
          </div>

          <ul>
            {CHANNELS.map((c, i) => (
              <li key={c.href} {...reveal(i * 0.07)} className="border-b border-surface last:border-0">
                <a
                  href={c.href}
                  target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="group relative flex items-baseline justify-between gap-4 py-5 transition-colors hover:text-accent"
                >
                  {/* Linha do accent que varre a base da linha no hover. */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                  <span className="font-mono text-xs uppercase tracking-[0.01em] text-mute transition-colors group-hover:text-accent">
                    {c.k}
                  </span>
                  <span className="flex items-center gap-2 text-right text-sm tracking-[-0.01em]">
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

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-surface pt-8 font-mono text-xs tracking-[0.01em] text-mute">
          <span>© 2026 Miguel Ribas Berlese</span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="relative inline-flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
            </span>
            Disponível para novos projetos
          </span>
          <span>Ribeirão Preto, SP — Brasil</span>
        </div>
      </div>
    </footer>
  );
}
