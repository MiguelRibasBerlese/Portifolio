import { CASES, type Case } from '../data';
import Hackathon from './Hackathon';
import { Counter, Eyebrow, Reveal, SplitWords } from './ui';

function Row({ label, children }: { label: string; children: string }) {
  return (
    <div className="grid gap-1.5 py-4 sm:grid-cols-[118px_1fr] sm:gap-6">
      <dt className="pt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute">{label}</dt>
      <dd className="text-[15px] leading-[1.7] text-dim">{children}</dd>
    </div>
  );
}

/* Card de case como um dossiê: metadados, título, um número que resume o
   resultado e as três perguntas que um recrutador ou cliente faz. Sem brilho
   seguindo o cursor: a seriedade vem da tipografia e do alinhamento. */
function CaseCard({ c, featured = false }: { c: Case; featured?: boolean }) {
  const body = (
    <div className="flex h-full flex-col p-6 md:p-9">
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{c.kind}</p>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{c.status}</p>
      </header>

      <h3 className="mt-6 font-display text-[clamp(30px,3.4vw,42px)] font-medium leading-none tracking-[-0.035em] text-ink">
        {c.name}
      </h3>
      <p className="mt-3 max-w-[34ch] text-[clamp(17px,1.6vw,19px)] leading-[1.45] text-dim">{c.headline}</p>

      <div className="mt-8 flex flex-wrap items-end gap-x-5 gap-y-1 border-t border-line pt-6">
        {c.figure.count ? (
          <Counter
            to={c.figure.count}
            className="font-display text-[clamp(40px,4.6vw,56px)] font-medium leading-[0.9] tracking-[-0.045em] text-ink"
          />
        ) : (
          <span className="font-display text-[clamp(34px,4vw,48px)] font-medium leading-[0.9] tracking-[-0.04em] text-ink">
            {c.figure.k}
          </span>
        )}
        <span className="max-w-[26ch] pb-1 text-[13px] leading-snug text-mute">{c.figure.v}</span>
      </div>

      <dl className="mt-6 divide-y divide-line/70 border-t border-line">
        <Row label="Problema">{c.problem}</Row>
        <Row label="O que eu fiz">{c.role}</Row>
        <Row label="Resultado">{c.result}</Row>
      </dl>

      <footer className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-line pt-5">
        <p className="font-mono text-[12px] leading-relaxed text-mute">
          <span className="sr-only">Tecnologias: </span>
          {c.stack.join('  /  ')}
        </p>
        {c.links.length > 0 && (
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {c.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-ink underline decoration-line underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </footer>
    </div>
  );

  return (
    <article
      id={`projeto-${c.id}`}
      className={`relative h-full overflow-hidden rounded-2xl border border-line bg-surface/70 transition-colors duration-500 hover:border-ink/20 ${
        featured && c.cover ? 'grid lg:grid-cols-[5fr_7fr]' : ''
      }`}
    >
      <span aria-hidden className="absolute left-0 top-0 h-px w-16 bg-accent" />
      {featured && c.cover && (
        <figure className="relative flex items-center overflow-hidden border-b border-line bg-[#04060a] lg:border-b-0 lg:border-r">
          <img
            src={c.cover}
            alt={`Capa do ${c.name}`}
            width={1200}
            height={900}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </figure>
      )}
      {body}
    </article>
  );
}

export default function Projects() {
  const [first, ...rest] = CASES;

  return (
    <section id="projetos" className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
      <Reveal>
        <Eyebrow>Trabalho selecionado</Eyebrow>
      </Reveal>
      <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <h2
          aria-label="Produtos em produção, não protótipos."
          className="max-w-[18ch] text-[clamp(34px,5.4vw,56px)] font-medium leading-[1.02] tracking-[-0.04em]"
        >
          <SplitWords text="Produtos em produção," stagger={0.06} />
          <span className="text-mute">
            <SplitWords text="não protótipos." delay={0.25} stagger={0.06} />
          </span>
        </h2>
        <Reveal delay={0.2}>
          <p className="max-w-[40ch] text-sm leading-[1.6] text-dim">
            Cada case mostra o problema, o que eu fiz com as minhas mãos e o que mudou depois.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-4">
        <Reveal>
          <CaseCard c={first} featured />
        </Reveal>
        <Hackathon />
        <div className="grid gap-4 lg:grid-cols-2">
          {rest.map((c, i) => (
            <Reveal key={c.id} delay={(i % 2) * 0.08} className={`h-full ${i === rest.length - 1 && rest.length % 2 ? 'lg:col-span-2' : ''}`}>
              <CaseCard c={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
