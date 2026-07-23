import { Eyebrow, Marquee, Reveal, reveal } from './ui';

const LAYERS = [
  { layer: 'Interface', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite'] },
  { layer: 'Servidor', items: ['NestJS', 'Node.js'] },
  { layer: 'Dados', items: ['PostgreSQL', 'Prisma'] },
  { layer: 'Integrações', items: ['Stripe', 'Anthropic API'] },
  { layer: 'Infra', items: ['Vercel', 'Railway'] },
];

const ALL = LAYERS.flatMap((l) => l.items);

export default function Stack() {
  return (
    <section id="stack" className="border-t border-surface">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        <Reveal blur>
          <Eyebrow>Stack</Eyebrow>
          <h2 className="mb-12 max-w-[20ch] text-[clamp(32px,5vw,48px)] font-medium leading-[1.1] tracking-[-0.03em]">
            Ferramentas que uso em produção.
          </h2>
        </Reveal>

        {/* `dl > div > dt,dd`: o div é o único wrapper permitido dentro de dl.
            Cada chip entra sozinho, escalonado por camada e por posição. */}
        <dl className="max-w-[900px]">
          {LAYERS.map((l, i) => (
            <div
              key={l.layer}
              className="grid grid-cols-1 gap-3 border-b border-surface py-6 md:grid-cols-[160px_1fr] md:gap-8"
            >
              <dt
                {...reveal(i * 0.06, 'left')}
                className="font-mono text-xs uppercase tracking-[0.01em] text-mute"
              >
                {l.layer}
              </dt>
              <dd className="flex flex-wrap gap-2">
                {l.items.map((item, j) => (
                  <span
                    key={item}
                    {...reveal(i * 0.06 + j * 0.05)}
                    className="rounded-full bg-surface px-3 py-1.5 font-mono text-[13px] tracking-[-0.01em] text-dim transition-colors duration-300 hover:bg-surface-hi hover:text-accent"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Decorativo: a lista acessível já está no dl acima, então aria-hidden. */}
      <div className="border-t border-surface py-8">
        <Marquee items={ALL} />
      </div>
    </section>
  );
}
