# miguelberlese.com

Portfólio de Miguel Ribas Berlese e vitrine comercial da NexMint Labs.

- **Para recrutadores:** cases com problema, o que eu fiz e resultado; trajetória; stack.
- **Para empresas:** oferta da NexMint (a partir de R$ 1.500, reunião de escopo grátis, código do cliente, ajustes por 1 ano), processo e WhatsApp com mensagem pronta.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 (tokens em `@theme`). Movimento 100% CSS, sem biblioteca de animação:
scroll-driven animations (`animation-timeline`) com fallback em JS, container queries nos cards, um único
`IntersectionObserver` para as entradas, e tudo cede a `prefers-reduced-motion`.

## Editar conteúdo

Todo texto, link e número está em [`src/data.ts`](src/data.ts). Não é preciso abrir componente para trocar um case.

## Rodar

```bash
npm ci
npm run dev      # desenvolvimento
npm run build    # produção em dist/
npm run lint
```
