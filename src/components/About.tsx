import { Eyebrow, Reveal, reveal, SplitWords, Spotlight } from './ui';

const FACTS = [
  { k: 'Empresa', v: 'NexMint Labs — co-fundador', href: 'https://nexmintlab.com' },
  { k: 'Atuação', v: 'Full-stack · produto · arquitetura' },
  { k: 'Base', v: 'Ribeirão Preto, SP — Brasil' },
  { k: 'Instagram', v: '@nexmint__', href: 'https://instagram.com/nexmint__' },
];

export default function About() {
  return (
    <section id="sobre" className="border-t border-surface">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 md:grid-cols-[55fr_45fr] md:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Sobre</Eyebrow>
            </Reveal>

            {/* tese — o momento de maior peso da seção, revelado palavra a palavra */}
            <h2
              aria-label="Software só vale o que resolve. O resto é decoração."
              className="mb-8 max-w-[24ch] text-[clamp(28px,4.4vw,40px)] font-medium leading-[1.15] tracking-[-0.03em]"
            >
              <SplitWords text="Software só vale o que resolve." stagger={0.06} />
              <span className="text-mute">
                <SplitWords text="O resto é decoração." delay={0.3} stagger={0.06} />
              </span>
            </h2>

            {/* pessoa */}
            <Reveal delay={0.1} blur>
              <div className="max-w-[62ch] space-y-5 text-base leading-[1.6] text-dim">
                <p>
                  Sou co-fundador da NexMint Labs, onde construo produtos digitais sob medida e SaaS para empresas
                  brasileiras. Trabalho o ciclo inteiro: modelagem de domínio, arquitetura de API, frontend e deploy.
                </p>
                <p>
                  No dia a dia é React e Next.js no cliente, Node e NestJS no servidor, PostgreSQL com Prisma nos dados.
                  Uso IA como ferramenta de engenharia — Anthropic API e automações — e não como enfeite de landing page.
                </p>
                <p>
                  Priorizo arquitetura limpa porque o custo de um sistema não está em escrevê-lo, está em mantê-lo dois
                  anos depois.
                </p>
              </div>
            </Reveal>
          </div>

          {/* prova + lugar */}
          <Reveal delay={0.12}>
            <Spotlight className="rounded-2xl">
              <dl className="rounded-2xl border border-transparent bg-surface p-6 transition-colors duration-500 hover:border-accent/25">
                {FACTS.map((f, i) => (
                  <div
                    key={f.k}
                    {...reveal(0.2 + i * 0.07)}
                    className="flex items-baseline justify-between gap-4 border-b border-surface-hi py-4 last:border-0"
                  >
                    <dt className="font-mono text-xs uppercase tracking-[0.01em] text-mute">{f.k}</dt>
                    <dd className="text-right text-sm text-ink">
                      {f.href ? (
                        <a
                          href={f.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group/link inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                        >
                          {f.v}
                          <span aria-hidden className="transition-transform duration-300 group-hover/link:translate-x-1">
                            ↗
                          </span>
                        </a>
                      ) : (
                        f.v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </Spotlight>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
