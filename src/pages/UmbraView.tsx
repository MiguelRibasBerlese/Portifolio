import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import { Btn, Eyebrow, MotionProvider, Reveal } from '../components/ui';
import { UMBRA, UMBRA_SLIDES, WA_ORCAMENTO } from '../data';

/* Case completo do UmbraView. Mesmo visual da home (tokens, Nav, Footer, botões),
   mas com espaço para contar o projeto de ponta a ponta: o problema, o que o produto
   faz, como funciona por dentro, a minha parte, a equipe e o resultado. */

function Lista({ itens, numerada = false }: { itens: { t: string; d: string }[]; numerada?: boolean }) {
  return (
    <ul className="border-t border-line">
      {itens.map((f, n) => (
        <Reveal key={f.t} delay={n * 0.04}>
          <li className="grid gap-2 border-b border-line py-6 md:grid-cols-[minmax(0,320px)_1fr] md:gap-10">
            <h3 className="flex items-baseline gap-4 font-display text-xl text-ink">
              {numerada && <span className="font-mono text-xs text-accent">{String(n + 1).padStart(2, '0')}</span>}
              {f.t}
            </h3>
            <p className="max-w-[62ch] leading-relaxed text-dim">{f.d}</p>
          </li>
        </Reveal>
      ))}
    </ul>
  );
}

function Secao({ id, eyebrow, titulo, children }: { id: string; eyebrow: string; titulo: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mb-12 max-w-[22ch] font-display text-[clamp(30px,4.4vw,52px)] leading-[1.05] tracking-[-0.02em] text-ink">
          {titulo}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}

export default function UmbraViewPage() {
  return (
    <MotionProvider>
      <a href="#conteudo" className="skip">
        Pular para o conteúdo
      </a>
      <Nav base="/" />
      <main id="conteudo">
        <header id="top" className="relative overflow-hidden">
          <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10 opacity-40" />
          <div className="relative mx-auto max-w-[1280px] px-5 pt-28 pb-24 md:px-10 md:pt-36 md:pb-32">
            <Reveal load>
              <a href="/#projeto-umbraview" className="inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-ink">
                <span aria-hidden>←</span> Todos os projetos
              </a>
            </Reveal>
            <Reveal load delay={0.05}>
              <p className="mt-10 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Case · NASA Space Apps Challenge 2026
              </p>
            </Reveal>
            <Reveal load delay={0.1}>
              <h1 className="mt-4 font-display text-[clamp(56px,11vw,150px)] leading-[0.9] tracking-[-0.04em] text-ink">
                UmbraView
              </h1>
            </Reveal>
            <Reveal load delay={0.15}>
              <p className="mt-6 max-w-[34ch] text-[clamp(20px,2.2vw,28px)] leading-snug text-dim">
                Onde e quando pousar no polo sul da Lua, com o relevo real medido pela NASA.
              </p>
            </Reveal>

            <Reveal load delay={0.2}>
              <dl className="mt-12 grid grid-cols-2 border-t border-line md:grid-cols-4">
                {UMBRA.facts.map((f) => (
                  <div key={f.k} className="border-b border-line py-5 pr-4 md:border-b-0">
                    <dt className="font-display text-3xl text-ink md:text-4xl">{f.k}</dt>
                    <dd className="mt-1 text-sm text-mute">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal load delay={0.25}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Btn href={UMBRA.live}>Abrir o UmbraView</Btn>
                <Btn href={UMBRA.video} variant="ghost">
                  Vídeo de submissão
                </Btn>
                <Btn href={UMBRA.repo} variant="ghost">
                  Repositório
                </Btn>
              </div>
            </Reveal>
          </div>
        </header>

        <Secao id="bastidores" eyebrow="Bastidores" titulo="Dois dias de maratona, do código ao pódio.">
          <Carousel slides={UMBRA_SLIDES} label="Fotos e vídeo dos bastidores do UmbraView" />
        </Secao>

        <Secao id="problema" eyebrow="O problema" titulo="No polo sul da Lua, a luz depende de cada cratera.">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-2 md:gap-16">
              <p className="text-lg leading-relaxed text-dim">
                O desafio <span className="text-ink">{UMBRA.challenge}</span> pedia uma ferramenta para escolher onde pousar. Perto do
                polo, o Sol passa rente ao horizonte e as montanhas fazem sombra por dias. Um ponto pode ter luz e contato com a Terra
                enquanto outro, a poucos quilômetros, fica no escuro.
              </p>
              <p className="text-lg leading-relaxed text-dim">
                A pergunta de quem planeja a missão é direta: <span className="text-ink">neste local e nesta data, o Sol e a Terra
                ficam acima do horizonte real?</span> O UmbraView responde isso para qualquer ponto, usando o relevo medido e não uma
                esfera lisa.
              </p>
            </div>
          </Reveal>
        </Secao>

        <Secao id="produto" eyebrow="O que ele faz" titulo="Uma ferramenta de planejamento que roda no navegador.">
          <Lista itens={UMBRA.features} />
        </Secao>

        <Secao id="por-dentro" eyebrow="Por dentro" titulo="Dados da NASA, conferidos com quem entende.">
          <Lista itens={UMBRA.engine} />
        </Secao>

        <Secao id="minha-parte" eyebrow="A minha parte" titulo="Do painel em React ao pitch para a banca.">
          <Lista itens={UMBRA.myPart} numerada />
          <Reveal>
            <div className="mt-14">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-mute">Umbra Team</p>
              <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-lg">
                {UMBRA.team.map((p) => (
                  <li key={p} className={p.startsWith('Miguel') ? 'text-accent' : 'text-dim'}>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Secao>

        <section className="mx-auto max-w-[1280px] px-5 pb-28 md:px-10">
          <Reveal>
            <div className="border-t border-line pt-14">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Resultado</p>
              <p className="mt-5 max-w-[24ch] font-display text-[clamp(32px,5vw,64px)] leading-[1.02] tracking-[-0.03em] text-ink">
                1º lugar em Ribeirão Preto e indicação ao julgamento global da NASA.
              </p>
              <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-dim">
                O mesmo cuidado com dado, teste e apresentação vai para os sites e sistemas da NexMint Labs. Se o seu projeto precisa
                sair do papel com esse nível de detalhe, me chama.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Btn href={WA_ORCAMENTO}>Pedir orçamento</Btn>
                <Btn href="/#projetos" variant="ghost">
                  Ver outros projetos
                </Btn>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer base="/" />
    </MotionProvider>
  );
}
