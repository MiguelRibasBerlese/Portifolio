import { Reveal, Eyebrow } from './ui';

const LAYERS = [
  { layer: 'Interface', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { layer: 'Servidor', items: ['NestJS', 'Node.js'] },
  { layer: 'Dados', items: ['PostgreSQL', 'Prisma'] },
  { layer: 'Integrações', items: ['Stripe', 'Anthropic API'] },
  { layer: 'Infra', items: ['Vercel', 'Railway'] },
];

export default function Stack() {
  return (
    <section id="stack" className="border-t border-surface">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10">
        <Reveal>
          <Eyebrow>Stack</Eyebrow>
          <h2 className="mb-12 max-w-[20ch] text-[clamp(32px,5vw,48px)] font-medium leading-[1.1] tracking-[-0.03em]">
            Ferramentas que uso em produção.
          </h2>
        </Reveal>

        {/* O div do Reveal é o wrapper do par dt/dd: `dl > div > div` é inválido. */}
        <dl className="max-w-[900px]">
          {LAYERS.map((l, i) => (
            <Reveal
              key={l.layer}
              delay={i * 0.04}
              className="grid grid-cols-1 gap-3 border-b border-surface py-6 md:grid-cols-[160px_1fr] md:gap-8"
            >
              <dt className="font-mono text-xs uppercase tracking-[0.01em] text-mute">{l.layer}</dt>
              <dd className="flex flex-wrap gap-2">
                {l.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-surface px-3 py-1.5 font-mono text-[13px] tracking-[-0.01em] text-dim"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
