import { Reveal, Eyebrow } from './ui';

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
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10">
        {/* Resend: sem formulário — endereços diretos e rotulados. */}
        <div className="grid gap-12 md:grid-cols-[45fr_55fr] md:gap-16">
          <Reveal>
            <Eyebrow>Contato</Eyebrow>
            <h2 className="max-w-[14ch] text-[clamp(32px,5vw,48px)] font-medium leading-[1.1] tracking-[-0.03em]">
              Vamos construir alguma coisa.
            </h2>
            <p className="mt-6 max-w-[42ch] text-base leading-[1.6] text-dim">
              Aberto para projetos sob medida, consultoria de arquitetura e parcerias. Resposta em até um dia útil.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ul>
              {CHANNELS.map((c) => (
                <li key={c.href} className="border-b border-surface last:border-0">
                  <a
                    href={c.href}
                    target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-5 transition-colors hover:text-accent"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.01em] text-mute">{c.k}</span>
                    <span className="text-right text-sm tracking-[-0.01em]">{c.v} ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-surface pt-8 font-mono text-xs tracking-[0.01em] text-mute">
          <span>© 2026 Miguel Ribas Berlese</span>
          <span className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-accent" />
            Disponível para novos projetos
          </span>
          <span>Ribeirão Preto, SP — Brasil</span>
        </div>
      </div>
    </footer>
  );
}
