import { Reveal, Eyebrow } from './ui';

type Project = {
  name: string;
  status: string;
  headline: string;
  body: string;
  stack: string[];
  links: { label: string; href: string }[];
  featured?: boolean;
};

const PROJECTS: Project[] = [
  {
    name: 'MintBoard',
    status: 'Produto próprio · beta ativo',
    headline: 'CRM SaaS flat-rate para agências digitais brasileiras.',
    body:
      'Co-fundei, arquitetei e desenvolvi da modelagem de domínio ao deploy. Backend em NestJS com Prisma sobre PostgreSQL, multi-tenant por organização; frontend em Next.js 14 com App Router e server actions. Billing por assinatura no Stripe com webhooks idempotentes, e automações de rotina de agência via Anthropic API.',
    stack: ['Next.js 14', 'NestJS', 'PostgreSQL', 'Prisma', 'Stripe', 'Anthropic API'],
    links: [
      { label: 'github.com/MiguelRibasBerlese/CRM-SaaS', href: 'https://github.com/MiguelRibasBerlese/CRM-SaaS' },
      { label: 'mintboard.nexmintlab.com', href: 'https://mintboard.nexmintlab.com' },
    ],
    featured: true,
  },
  {
    name: 'HubML',
    status: 'Em produção · privado',
    headline: 'Publicação automatizada de 960 produtos no Mercado Livre.',
    body:
      'O catálogo exigia mapeamento de categorias, atributos obrigatórios que variam por categoria e validação contra a API do Mercado Livre em escala. As ferramentas prontas quebravam ou fabricavam dados. Construí um pipeline que valida, enriquece e publica cada anúncio com dado real.',
    stack: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Mercado Livre API'],
    links: [],
  },
  {
    name: 'Portfólio NexMint',
    status: 'Este site · open source',
    headline: 'Portfólio estático com direção visual travada em design tokens.',
    body:
      'React 19 sobre Vite, tipado ponta a ponta. Tailwind v4 com os tokens declarados em @theme — profundidade só por degrau de background, um único accent. Framer Motion apenas em animação de entrada.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    links: [{ label: 'github.com/MiguelRibasBerlese/Portifolio', href: 'https://github.com/MiguelRibasBerlese/Portifolio' }],
  },
  {
    name: 'Cuidar',
    status: 'Em desenvolvimento',
    headline: 'SaaS de gestão de cuidado para pacientes crônicos e idosos.',
    body:
      'Prontuário compartilhado entre cuidador, família e equipe clínica, com rotina de medicação e registro de intercorrências.',
    stack: ['A definir'],
    links: [],
  },
];

function Card({ p }: { p: Project }) {
  return (
    <article className="flex h-full flex-col rounded-2xl bg-surface p-6 transition-colors hover:bg-surface-hi">
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-2xl font-medium tracking-[-0.01em]">{p.name}</h3>
        <span className="font-mono text-xs uppercase tracking-[0.01em] text-mute">{p.status}</span>
      </div>

      <p
        className={`mb-4 font-medium tracking-[-0.02em] ${
          p.featured ? 'text-[clamp(24px,3.4vw,32px)] leading-[1.2]' : 'text-xl leading-[1.35]'
        }`}
      >
        {p.headline}
      </p>

      <p className="mb-8 max-w-[62ch] text-sm leading-[1.6] text-dim">{p.body}</p>

      <div className="mt-auto flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-surface-hi px-3 py-1 font-mono text-xs tracking-[0.01em] text-mute"
          >
            {s}
          </span>
        ))}
      </div>

      {p.links.length > 0 && (
        <div className="mt-6 flex flex-col gap-2 border-t border-surface-hi pt-5">
          {p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-dim transition-colors hover:text-accent"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projetos" className="mx-auto max-w-[1200px] px-5 py-20 md:px-10">
      <Reveal>
        <Eyebrow>Trabalho selecionado</Eyebrow>
        <h2 className="mb-12 max-w-[20ch] text-[clamp(32px,5vw,48px)] font-medium leading-[1.1] tracking-[-0.03em]">
          Produtos em produção, não protótipos.
        </h2>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.05} className={p.featured ? 'md:col-span-2' : ''}>
            <Card p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
