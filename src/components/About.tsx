import { Reveal, Eyebrow } from './ui';

const FACTS = [
  { k: 'Empresa', v: 'NexMint Labs — co-fundador', href: 'https://nexmintlab.com' },
  { k: 'Atuação', v: 'Full-stack · produto · arquitetura' },
  { k: 'Base', v: 'Ribeirão Preto, SP — Brasil' },
  { k: 'Instagram', v: '@nexmint__', href: 'https://instagram.com/nexmint__' },
];

export default function About() {
  return (
    <section id="sobre" className="border-t border-surface">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10">
        <div className="grid gap-12 md:grid-cols-[55fr_45fr] md:gap-16">
          <Reveal>
            <Eyebrow>Sobre</Eyebrow>
            {/* tese */}
            <h2 className="mb-8 max-w-[24ch] text-[clamp(28px,4.4vw,40px)] font-medium leading-[1.15] tracking-[-0.03em]">
              Software só vale o que resolve. O resto é decoração.
            </h2>
            {/* pessoa */}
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

          {/* prova + lugar */}
          <Reveal delay={0.08}>
            <dl className="rounded-2xl bg-surface p-6">
              {FACTS.map((f) => (
                <div key={f.k} className="flex items-baseline justify-between gap-4 border-b border-surface-hi py-4 last:border-0">
                  <dt className="font-mono text-xs uppercase tracking-[0.01em] text-mute">{f.k}</dt>
                  <dd className="text-right text-sm text-ink">
                    {f.href ? (
                      <a href={f.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                        {f.v} ↗
                      </a>
                    ) : (
                      f.v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
