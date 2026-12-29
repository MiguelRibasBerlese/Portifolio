/* Todo o conteúdo do site mora aqui. Trocar um texto, um link ou um número
   não exige abrir componente nenhum. */

export const WHATSAPP = '5516994026174';

/** Link do WhatsApp já com a mensagem escrita: quem clica não trava na tela
    em branco, e a origem ("portfólio") chega junto pra medir o canal. */
export const wa = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

export const WA_ORCAMENTO = wa('Olá! Vim pelo portfólio do Miguel e quero um orçamento para um site ou sistema.');
export const WA_RECRUTADOR = wa('Olá, Miguel! Vi seu portfólio e quero conversar sobre uma vaga.');

export const LINKS = {
  github: 'https://github.com/MiguelRibasBerlese',
  linkedin: 'https://linkedin.com/in/miguel-ribas-berlese-2927b0339',
  email: 'mailto:miguelberlese14@gmail.com',
  instagram: 'https://instagram.com/nexmint_',
  nexmint: 'https://nexmintlab.com',
};

export type Case = {
  id: string;
  name: string;
  kind: string;
  status: string;
  headline: string;
  problem: string;
  role: string;
  result: string;
  stack: string[];
  links: { label: string; href: string }[];
  /** Número ou palavra que resume o case, mostrado grande no card. */
  figure: { k: string; v: string; count?: number };
  /** Capa real do projeto, quando existe. */
  cover?: string;
  /** Página própria com o case completo, quando existe. */
  page?: string;
  /** Vídeo curto e fotos mostrados dentro do card. `nota` diz se é foto real ou tela de demonstração. */
  media?: {
    video: string;
    poster: string;
    fotos: { src: string; alt: string; nota: string }[];
  };
};

export const CASES: Case[] = [
  {
    id: 'umbraview',
    name: 'UmbraView',
    kind: 'Hackathon, equipe de 5',
    status: '1º lugar regional · NASA Space Apps 2026',
    headline: 'Onde e quando pousar no polo sul da Lua.',
    problem:
      'Escolher um local de pouso no polo sul lunar depende de saber quando o Sol e a Terra ficam acima do horizonte, e isso muda com o relevo de cada cratera.',
    role:
      'Desenvolvi o painel de informações em React (janelas de pouso, nascer e pôr do Sol e da Terra) com testes escritos antes do código, refiz os dados de relevo a partir dos arquivos da NASA com Python e medi o desempenho da cena 3D. Quando um integrante saiu, assumi o vídeo, a identidade visual e o pitch.',
    result:
      '1º lugar entre 15 projetos na etapa Ribeirão Preto do NASA Space Apps Challenge 2026 e indicação como Global Nominee, para o julgamento global da NASA.',
    stack: ['React', 'TypeScript', 'Python', 'Cena 3D', 'TDD', 'GitHub Actions'],
    figure: { k: '1º de 15', v: 'projetos na etapa Ribeirão Preto' },
    cover: '/cases/umbraview.webp',
    page: '/umbraview/',
    links: [
      { label: 'Repositório', href: 'https://github.com/EnzoDaun/umbraview' },
      { label: 'Vídeo de submissão', href: 'https://youtu.be/GkN_n3TC-Ts' },
    ],
  },
  {
    id: 'lan-cs2',
    name: 'LAN CS2',
    kind: 'Projeto pessoal',
    status: 'Usado ao vivo · LAN de 28/12/2026',
    headline: 'Transmissão estilo Major e estatísticas automáticas para a LAN de CS2 dos amigos.',
    problem:
      'Nos nossos campeonatos, o sistema anterior obrigava alguém a copiar dado por dado do placar da Gamers Club. E o placar mostra quem matou mais, não quem decidiu o round.',
    role:
      'Fiz sozinho, com o Claude Code, quase tudo entre 24 e 26 de dezembro. O servidor da partida (Fire Games, com o plugin MatchZy) avisa a minha API no fim de cada round, e o placar, o ranking e o MVP se atualizam sozinhos. Criei uma nota própria que pesa kills, dano, assistências, multi-kills e clutches, e títulos no fim da partida. Um PC espectador envia o estado do jogo pelo Game State Integration do CS2, e o site desenha por cima o placar, a vida e as armas de cada um, o tempo da bomba e as animações de MVP, troca de lados e pause. Um bot de câmera escolhe qual jogador mostrar.',
    result:
      '5 partidas e 125 rounds na TV sem ninguém digitar um número, e o pessoal achou que era um produto pronto. O bot de câmera precisou ser trocado no meio da LAN e é o próximo ponto que vou melhorar.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'MatchZy', 'CS2 GSI'],
    figure: { k: '125', v: 'rounds transmitidos sem digitar nenhum dado', count: 125 },
    media: {
      video: '/cases/lan/lan.mp4',
      poster: '/cases/lan/poster.webp',
      fotos: [
        { src: '/cases/lan/transmissao.webp', alt: 'Transmissão com o placar, o tempo da bomba e a vida e as armas dos dez jogadores', nota: 'Demonstração' },
        { src: '/cases/lan/mvp.webp', alt: 'Animação de MVP da partida com a nota do jogador e as estatísticas', nota: 'Demonstração' },
      ],
    },
    links: [{ label: 'Ver a demonstração', href: 'https://cs-webserver.vercel.app/lan/demo' }],
  },
  {
    id: 'vitacare',
    name: 'VitaCare',
    kind: 'Front-end, em equipe',
    status: 'TCC · 14 casos de uso homologados',
    headline: 'Acompanhamento de pacientes crônicos e idosos para clínicas e cuidadores.',
    problem:
      'Os dados do paciente ficam espalhados entre papel, caderno e WhatsApp: remédio e registro são esquecidos e não existe histórico confiável. Na pesquisa com 73 respondentes, 85% dos profissionais testariam o sistema e 65% pagariam por ele.',
    role:
      'No front-end, com o Enzo, fui o dono da integração com a API de três partes: pacientes, acompanhamento (formulários, visitas e anexos) e medicação com alertas e notificações, ligando 18 rotas só nesta última. A edição de paciente envia só o que mudou, para não sobrescrever o responsável que outra pessoa trocou, e a busca por CPF saiu da URL por ser dado sensível. Em cada bloco escrevi o desenho antes, os testes antes do código e conferi no celular e em 1920 px. O back-end e a infraestrutura são do Mateus.',
    result:
      'PWA vendido por assinatura (R$ 499 e R$ 1.990 por mês), com cerca de 3 mil testes automatizados, os 14 casos de uso homologados de ponta a ponta e o teste de carga (50 usuários e 1.000 pacientes num único núcleo) sem nenhum erro de servidor.',
    stack: ['React', 'MUI', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Docker'],
    figure: { k: '3 mil', v: 'testes automatizados no sistema' },
    links: [],
  },
  {
    id: 'mintboard',
    name: 'MintBoard',
    kind: 'SaaS próprio da NexMint',
    status: 'Beta',
    headline: 'CRM com preço fixo para agências digitais brasileiras.',
    problem:
      'CRMs do mercado cobram por usuário: uma agência de 5 pessoas paga mais a cada contratação, por uma ferramenta pensada para vendas de outro país.',
    role:
      'Co-fundei, arquitetei e desenvolvi da modelagem de domínio ao deploy: multi-tenant por organização, assinatura no Stripe com webhooks idempotentes e automações da rotina de agência com a API da Anthropic (Claude).',
    result: 'Produto próprio em beta, com plano de preço fixo: a conta não sobe a cada pessoa que a agência contrata.',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Stripe', 'Claude API'],
    figure: { k: 'Preço fixo', v: 'por agência, não por usuário' },
    links: [],
  },
  {
    id: 'hubml',
    name: 'HubML',
    kind: 'Sistema interno',
    status: 'Em produção',
    headline: 'Publicação automatizada de produtos no Mercado Livre.',
    problem:
      'Cada categoria do Mercado Livre exige atributos diferentes, e as ferramentas prontas quebravam ou inventavam dados para preencher os campos.',
    role:
      'Construí um pipeline que mapeia a categoria, valida os atributos obrigatórios contra a API oficial, enriquece o anúncio com dado real e só então publica.',
    result: 'Catálogo inteiro publicado sem preenchimento manual e sem dado fabricado.',
    stack: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'API Mercado Livre'],
    links: [],
    figure: { k: '960', v: 'produtos publicados sem preenchimento manual', count: 960 },
  },
  {
    id: 'linka',
    name: 'Linka Comunicações',
    kind: 'Experiência profissional',
    status: 'Único dev da empresa',
    headline: 'Sites de clientes, automações e IA aplicada ao dia a dia.',
    problem:
      'Uma agência de comunicação com demanda de sites para clientes e muita tarefa manual repetida no operacional.',
    role:
      'Como único desenvolvedor, entreguei sites e landing pages de clientes e automatizei rotinas internas com n8n e LLMs, do levantamento à publicação.',
    result: 'Sites no ar para clientes da agência e rotinas manuais trocadas por fluxos automáticos.',
    stack: ['React', 'JavaScript', 'n8n', 'LLMs'],
    figure: { k: 'Único dev', v: 'responsável por sites e automações' },
    links: [{ label: 'Repositórios no GitHub', href: 'https://github.com/MiguelRibasBerlese?tab=repositories' }],
  },
];

export const TIMELINE = [
  {
    when: 'Hoje',
    title: 'Co-fundador e engenheiro de software · NexMint Labs',
    text: 'Sites, sistemas e SaaS sob medida para pequenas e médias empresas. Do escopo ao deploy.',
  },
  {
    when: '2026',
    title: '1º lugar · NASA Space Apps Challenge, Ribeirão Preto',
    text: 'UmbraView: 1º entre 15 projetos e Global Nominee para o julgamento da NASA. Interface, testes, vídeo e pitch.',
  },
  {
    when: '2026',
    title: 'TCC · VitaCare',
    text: 'PWA para acompanhar pacientes crônicos e idosos. Fiz a integração do front-end com a API em pacientes, acompanhamento e medicação com alertas.',
  },
  {
    when: 'Antes',
    title: 'Desenvolvedor · Linka Comunicações',
    text: 'Único desenvolvedor da empresa: sites de clientes, automações com n8n e IA aplicada.',
  },
  {
    when: 'Ago/2027',
    title: 'Engenharia de Software · UNAERP',
    text: '8º semestre, com conclusão prevista para agosto de 2027.',
  },
];

/** Cada ferramenta com um exemplo real de onde ela entrou. Sem nota de 0 a
    100: o exemplo diz mais do que a porcentagem. */
export type Ferramenta = { name: string; use: string; onde: string[] };
export type Camada = { layer: string; tag: string; intro: string; tools: Ferramenta[] };

/** Cada camada vira um card na seção Stack. `onde` são os projetos em que a
    ferramenta entrou de verdade, mostrados como etiquetas. */
export const STACK: Camada[] = [
  {
    layer: 'Interface',
    tag: 'O que a pessoa vê e toca',
    intro: 'Tela rápida no celular, animação que explica em vez de enfeitar e componente tipado para não quebrar em produção.',
    tools: [
      { name: 'React 19', use: 'O painel de janelas de pouso do UmbraView e este portfólio, com a versão de toque separada da de mouse.', onde: ['UmbraView', 'Portfólio'] },
      { name: 'Next.js', use: 'O front do MintBoard, com área separada por organização, e a transmissão da LAN, que desenha placar e animações por cima do jogo.', onde: ['MintBoard', 'LAN CS2'] },
      { name: 'TypeScript', use: 'Tipagem estrita de ponta a ponta: o dado que sai da API é o mesmo que a tela espera.', onde: ['MintBoard', 'HubML', 'LAN CS2'] },
      { name: 'Tailwind CSS', use: 'Cores, fontes e espaçamentos num único arquivo de tema. Trocar a identidade visual deste site foi mexer nele.', onde: ['Portfólio'] },
      { name: 'Vite', use: 'Build deste portfólio, que abre rápido até em celular antigo.', onde: ['Portfólio'] },
    ],
  },
  {
    layer: 'Servidor',
    tag: 'Regras de negócio e integrações',
    intro: 'API organizada por domínio, validação na entrada e integração que não inventa dado quando a outra ponta falha.',
    tools: [
      { name: 'NestJS', use: 'API do MintBoard e pipeline do HubML, com cada parte do negócio no seu módulo.', onde: ['MintBoard', 'HubML'] },
      { name: 'Node.js', use: 'Base das APIs, dos jobs de publicação do HubML e da API que recebe os eventos da partida na LAN.', onde: ['HubML', 'LAN CS2'] },
      { name: 'Python', use: 'Reprocessei os dados de relevo da NASA para a cena 3D do UmbraView.', onde: ['UmbraView'] },
      { name: 'APIs e webhooks', use: 'API oficial do Mercado Livre no HubML e o servidor do CS2 avisando o site no fim de cada round.', onde: ['HubML', 'LAN CS2'] },
    ],
  },
  {
    layer: 'Dados',
    tag: 'Onde a informação mora',
    intro: 'Modelagem pensada antes do código, migration versionada e cada cliente enxergando só o que é dele.',
    tools: [
      { name: 'PostgreSQL', use: 'Banco do MintBoard, com os dados de cada agência separados, e o histórico de partidas e notas da LAN.', onde: ['MintBoard', 'LAN CS2'] },
      { name: 'Prisma', use: 'Modelagem e migrations do MintBoard, do HubML e da LAN.', onde: ['MintBoard', 'HubML', 'LAN CS2'] },
      { name: 'SQL', use: 'Consultas de relatório quando o ORM não dá conta sozinho.', onde: ['MintBoard'] },
      { name: 'Neon', use: 'Postgres gerenciado, sem servidor de banco pra manter.', onde: ['MintBoard'] },
    ],
  },
  {
    layer: 'IA e automação',
    tag: 'Tempo de volta para quem trabalha',
    intro: 'IA só onde ela economiza tempo de verdade, sempre com alguém conferindo o que sai.',
    tools: [
      { name: 'Claude API', use: 'Automações da rotina de agência dentro do MintBoard.', onde: ['MintBoard'] },
      { name: 'n8n', use: 'Rotinas manuais da Linka viraram fluxos automáticos.', onde: ['Linka'] },
      { name: 'LLMs', use: 'Resumos, classificação e rascunhos, conferindo o que o modelo entrega antes de usar.', onde: ['Linka', 'MintBoard'] },
      { name: 'Claude Code', use: 'Par de programação: plano e teste antes, revisão em Pull Request depois. Foi com ele que a LAN saiu em três dias.', onde: ['LAN CS2', 'Portfólio'] },
    ],
  },
  {
    layer: 'Qualidade e entrega',
    tag: 'O que impede o bug de chegar ao cliente',
    intro: 'Teste escrito antes, revisão em toda mudança e prévia no ar antes de publicar.',
    tools: [
      { name: 'TDD', use: 'Testes escritos antes do código no painel do UmbraView e nos blocos do VitaCare.', onde: ['UmbraView', 'VitaCare'] },
      { name: 'Code review', use: 'Toda mudança passa por Pull Request antes de ir pro ar.', onde: ['VitaCare', 'Portfólio'] },
      { name: 'GitHub Actions', use: 'Integração contínua do UmbraView a cada push.', onde: ['UmbraView'] },
      { name: 'Vercel', use: 'Deploy deste site e da LAN, com uma prévia a cada Pull Request.', onde: ['Portfólio', 'LAN CS2'] },
      { name: 'Stripe', use: 'Assinaturas do MintBoard com webhooks que não cobram duas vezes.', onde: ['MintBoard'] },
    ],
  },
];

/** O que a NexMint promete em público. Mesmos termos dos Reels: quem chega
    pelo TikTok reconhece a oferta. */
export const OFFER = [
  { k: 'A partir de R$ 1.500', v: 'Site sob medida, escrito do zero. Nada de template igual ao do concorrente.' },
  { k: 'Reunião de escopo grátis', v: 'Você sai da conversa sabendo o que precisa, quanto custa e em quanto tempo.' },
  { k: 'O código é seu', v: 'Sem aluguel eterno nem refém de plataforma. O projeto fica no seu nome.' },
  { k: 'Ajustes por 1 ano', v: 'Mudou um preço, um texto, um horário? A gente ajusta.' },
];

export const SERVICES = [
  {
    title: 'Sites e landing pages',
    text: 'Presença digital que abre rápido no celular, aparece no Google e leva o cliente direto pro seu WhatsApp.',
    tag: 'Comércio · serviços · profissionais',
  },
  {
    title: 'Sistemas web e SaaS',
    text: 'Painéis, CRMs, agendamentos e áreas do cliente feitos para o seu processo, não o contrário.',
    tag: 'PMEs · operações internas',
  },
  {
    title: 'Automação e IA',
    text: 'Tarefas repetidas viram fluxo automático. IA onde ela economiza tempo de verdade, não de enfeite.',
    tag: 'n8n · LLMs · integrações',
  },
];

/** Mesmo passo a passo do site da NexMint: quem vem de lá reconhece. */
export const PROCESS = [
  {
    when: '30 min',
    step: 'Conversa de verdade',
    text: 'Entendo o problema real, não só o que você acha que precisa. Por chamada ou WhatsApp, direto com um sócio.',
  },
  {
    when: '48 horas',
    step: 'Escopo fechado',
    text: 'Você recebe escopo claro, prazo realista e preço fechado. Sem letra miúda, sem taxa que aparece depois.',
  },
  {
    when: '~8 semanas',
    step: 'Código, do zero',
    text: 'Entregas semanais que você vê funcionando. Nada de arrastar bloco: o site é escrito em cima de como o seu negócio vende.',
  },
  {
    when: '+ 1 ano',
    step: 'No ar, com suporte',
    text: 'Deploy, treinamento e um ano de suporte incluso. O repositório fica no seu nome: o código é seu.',
  },
];

/** Bastidores do NASA Space Apps 2026. Fotos e vídeo da própria equipe. */
/** Blocos da esfera do fechamento: telas reais (este site, UmbraView) e fotos
    do hackathon. A legenda aparece quando a pessoa clica num bloco. */
export const CLOSING_TILES = [
  { src: '/tiles/umbraview-logo.webp', title: 'UmbraView', tag: '1º lugar regional · NASA Space Apps 2026' },
  { src: '/tiles/lan-transmissao.webp', title: 'Transmissão da LAN de CS2', tag: 'Placar e bomba ao vivo · tela de demonstração' },
  { src: '/tiles/site-hero.webp', title: 'Este portfólio', tag: 'React 19 · Tailwind v4 · feito pela NexMint' },
  { src: '/tiles/hack-monitores.webp', title: 'Maratona do UmbraView', tag: 'NASA Space Apps · Ribeirão Preto' },
  { src: '/tiles/site-nexmint.webp', title: 'NexMint Labs', tag: 'Sites e sistemas sob medida' },
  { src: '/tiles/orbit-logo.webp', title: 'Orbit', tag: 'Meu próximo produto · em breve' },
  { src: '/tiles/umbraview-lua.webp', title: 'UmbraView · polo sul da Lua', tag: 'Relevo real da NASA (LOLA)' },
  { src: '/tiles/hack-ranking.webp', title: 'Classificação final', tag: '1º de 15 projetos · Global Nominee' },
  { src: '/tiles/site-projetos.webp', title: 'Projetos em produção', tag: 'Problema, resultado e o que eu fiz' },
  { src: '/tiles/lan-telao.webp', title: 'LAN de CS2', tag: '5 partidas e 125 rounds na TV' },
  { src: '/tiles/nexmint-logo.webp', title: 'NexMint Labs', tag: 'A partir de R$ 1.500 · o código é seu' },
  { src: '/tiles/hack-equipe.webp', title: 'Umbra Team', tag: '5 pessoas, 1 desafio da NASA' },
  { src: '/tiles/lan-mvp.webp', title: 'MVP da partida', tag: 'Nota própria · tela de demonstração' },
  { src: '/tiles/site-servicos.webp', title: 'Serviços NexMint', tag: 'Sites · sistemas · automação e IA' },
  { src: '/tiles/hack-video.webp', title: 'Bastidores em vídeo', tag: 'NASA Space Apps 2026' },
  { src: '/tiles/orbit-simbolo.webp', title: 'Orbit', tag: 'As vagas giram em volta de você' },
  { src: '/tiles/site-stack.webp', title: 'Stack em produção', tag: 'React · Node · Python · Claude API' },
  { src: '/tiles/hack-pausa.webp', title: 'Pausa na maratona', tag: 'NASA Space Apps 2026' },
  { src: '/tiles/lan-veto.webp', title: 'Veto de mapas', tag: 'LAN de CS2 · tela de demonstração' },
  { src: '/tiles/site-trajetoria.webp', title: 'Trajetória', tag: 'UNAERP · Linka · NexMint' },
  { src: '/tiles/hack-global.webp', title: 'Rumo à fase global', tag: 'NASA Space Apps 2026' },
];

/* ---------- Página do case UmbraView (/umbraview/) ---------- */

export type Slide =
  | { kind: 'video'; src: string; poster: string; w: number; h: number; title: string; caption: string }
  | { kind: 'image'; src: string; w: number; h: number; alt: string; title: string; caption: string };

/** Carrossel na ordem da história: maratona, equipe, anúncio e resultado. */
export const UMBRA_SLIDES: Slide[] = [
  {
    kind: 'video',
    src: '/umbraview/bastidores.mp4',
    poster: '/umbraview/bastidores-poster.webp',
    w: 720,
    h: 1280,
    title: 'Bastidores',
    caption: 'Os bastidores da maratona, da ideia ao pitch para a banca.',
  },
  {
    kind: 'image',
    src: '/umbraview/monitores.webp',
    w: 1600,
    h: 1200,
    alt: 'Monitores com o código do UmbraView aberto durante a maratona',
    title: 'Código na tela',
    caption: 'O UmbraView tomando forma nas telas durante a maratona.',
  },
  {
    kind: 'image',
    src: '/umbraview/equipe-reuniao.webp',
    w: 1200,
    h: 1600,
    alt: 'Equipe Umbra Team reunida alinhando a entrega',
    title: 'Umbra Team',
    caption: 'A equipe reunida para alinhar a entrega.',
  },
  {
    kind: 'image',
    src: '/umbraview/pausa.webp',
    w: 1600,
    h: 900,
    alt: 'Parte da equipe numa pausa durante o hackathon',
    title: 'Pausa na maratona',
    caption: 'Parte da equipe numa pausa entre uma rodada e outra.',
  },
  {
    kind: 'image',
    src: '/umbraview/ranking-anuncio.webp',
    w: 739,
    h: 1193,
    alt: 'Anúncio do julgamento local do NASA Space Apps Ribeirão Preto: quem vai representar a cidade na fase global',
    title: 'O anúncio',
    caption: 'A banca local avaliou os 15 projetos e escolheu dois para a fase global.',
  },
  {
    kind: 'image',
    src: '/umbraview/ranking-classificacao.webp',
    w: 739,
    h: 1193,
    alt: 'Classificação final do julgamento local: UmbraView em 1º lugar entre 15 projetos, como Global Nominee',
    title: '1º de 15',
    caption: 'UmbraView em primeiro na classificação de Ribeirão Preto.',
  },
  {
    kind: 'image',
    src: '/umbraview/ranking-fase-global.webp',
    w: 739,
    h: 1193,
    alt: 'Anúncio oficial: UmbraView vai para a fase global do NASA Space Apps Challenge',
    title: 'Rumo à fase global',
    caption: 'Global Nominee: o projeto segue para o julgamento global da NASA.',
  },
];

export const UMBRA = {
  live: 'https://enzodaun.github.io/umbraview/',
  repo: 'https://github.com/EnzoDaun/umbraview',
  video: 'https://youtu.be/GkN_n3TC-Ts',
  challenge: 'Lunar Landing Site Navigator',
  facts: [
    { k: '1º de 15', v: 'projetos na etapa Ribeirão Preto' },
    { k: 'Global', v: 'Nominee, segue para o julgamento da NASA' },
    { k: '2 dias', v: 'de maratona, 14 e 15 de novembro de 2026' },
    { k: '5', v: 'pessoas na Umbra Team' },
  ],
  features: [
    {
      t: 'A Lua inteira em 3D',
      d: 'Cor e relevo reais da NASA, com rotação e zoom. Perto do polo sul, o terreno fino de 80 m mostra até as crateras pequenas, com a luz do Sol da data escolhida.',
    },
    {
      t: 'Um clique escolhe o local',
      d: 'Qualquer ponto da Lua. O painel mostra o Sol e a Terra agora, o próximo pôr do Sol, a luz ao longo do período e as janelas de pouso.',
    },
    {
      t: 'O céu visto do chão',
      d: 'O contorno do horizonte em 360° com o caminho do Sol e da Terra: linha cheia onde aparecem, tracejada onde o relevo esconde.',
    },
    {
      t: 'Linha do tempo das janelas',
      d: 'Sol, Terra e janelas de pouso no período, com um cursor que marca a hora no gráfico e pode virar a data do cálculo.',
    },
    {
      t: 'Mapa de áreas de pouso',
      d: 'Um botão pinta sobre a Lua os lugares com janela de pouso no período. O cálculo roda num Worker, sem travar a tela.',
    },
    {
      t: 'Locais reais da Artemis III',
      d: 'Lista com o pouso da IM-2 e o centro de 7 das 9 regiões candidatas da Artemis III, que também funciona só pelo teclado.',
    },
  ],
  engine: [
    {
      t: 'Dados da NASA',
      d: 'Modelos de elevação LOLA do polo sul até 84°S, recortados dos arquivos originais por scripts próprios. No resto da Lua, relevo global de 1,9 km por pixel, com aviso de resultado aproximado.',
    },
    {
      t: 'Conferido com a NASA e o JPL',
      d: 'O horizonte calculado foi comparado com os mapas de visibilidade da NASA, e as posições do Sol e da Terra com o SPICE do JPL e o pyproj.',
    },
    {
      t: 'Tudo no navegador',
      d: 'Site estático, sem servidor: o motor calcula horizonte, Sol e Terra hora a hora direto na máquina de quem acessa.',
    },
    {
      t: 'Qualidade de produto',
      d: 'CI roda lint, testes e build em todo PR. O contraste de cada par de cores do tema é verificado por teste. Uso de IA declarado e licença MIT.',
    },
  ],
  myPart: [
    {
      t: 'Painel de informações',
      d: 'Construí em React o painel do local escolhido: janelas de pouso, nascer e pôr do Sol e da Terra, com os testes escritos antes do código.',
    },
    {
      t: 'Dados de relevo',
      d: 'Refiz em Python os dados de relevo a partir dos arquivos originais da NASA.',
    },
    {
      t: 'Desempenho da cena 3D',
      d: 'Medi o desempenho da cena 3D, que desenha a Lua inteira e o terreno fino do polo.',
    },
    {
      t: 'Vídeo, identidade e pitch',
      d: 'Quando um integrante saiu, assumi o vídeo de submissão, a identidade visual e a apresentação para a banca.',
    },
  ],
  team: [
    'Enzo Shimada Daun',
    'Mateus Berlingieri Lusvarghi',
    'Marco Antônio Lonardon Júnior',
    'Miguel Ribas Berlese',
    'Rechierli Campelo Simões Barrozo',
  ],
};
