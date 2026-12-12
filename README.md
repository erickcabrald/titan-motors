# Titans Motors

Plataforma automotiva premium desenvolvida em React para apresentar um estoque demonstrativo de veículos, permitir buscas e filtros, exibir páginas detalhadas e consultar valores reais de referência na FIPE.

## Objetivo

O projeto simula a experiência digital de uma revendedora premium, com identidade visual própria, navegação responsiva e funcionalidades reais. Foi criado como trabalho acadêmico de Desenvolvimento Web e está preparado para publicação.

## Prints

> Adicione aqui os prints finais após a publicação:
>
> - `docs/desktop.png` — versão Desktop (1440 px)
> - `docs/mobile.png` — versão Mobile (375 px)

## Tecnologias

- React 19
- JavaScript
- Vite
- Tailwind CSS v4
- React Router DOM
- Lucide React
- Fetch API

## Funcionalidades

- Home comercial responsiva
- Catálogo com busca, filtros de categoria, marca, preço e ordenação
- Página individual de cada veículo com galeria e similares
- Consulta real de marcas, modelos, anos e valores na API FIPE
- Página institucional
- Formulário com validação e confirmação local demonstrativa
- Menu mobile e rotas SPA

## Instalação e execução

```bash
pnpm install
pnpm dev
```

Para gerar a versão de produção:

```bash
pnpm build
```

## Integração FIPE

A seção “Consulte o valor de referência FIPE”, disponível na página de estoque, faz chamadas HTTP reais com `fetch` para a API v2 documentada em [fipe.api.br](https://fipe.api.br/docs/comece-aqui). Cada página de veículo também permite buscar uma referência compatível por marca, modelo e ano. O catálogo da Titans é demonstrativo e o preço de venda permanece separado do valor público de referência FIPE.

## Publicação

- GitHub: `adicione-o-link-do-repositorio`
- Deploy: `adicione-o-link-do-deploy`

O arquivo `vercel.json` inclui o rewrite necessário para que o acesso direto às rotas internas da SPA não resulte em erro 404 na Vercel.

## Reflexão

Ter um projeto documentado e publicado transforma código em evidência concreta de capacidade. No portfólio, ele demonstra não apenas domínio técnico, mas também organização, preocupação com experiência do usuário, comunicação e habilidade para concluir e disponibilizar um produto.

O README costuma ser a primeira coisa que um recrutador lê porque oferece uma visão rápida do problema resolvido, das escolhas técnicas e do nível de acabamento do projeto. Uma boa documentação reduz o esforço necessário para entender, executar e avaliar a aplicação — e revela maturidade profissional antes mesmo da análise detalhada do código.
