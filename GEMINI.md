# GEMINI.md — Contexto do Projeto

## O que é
Portfólio pessoal de **Daniela Máximo**, Designer com foco em **ilustração e
design editorial**. Site institucional simples: apresentação, galeria de
trabalhos (ilustrações/projetos editoriais), página sobre e contato.
**Não há backend, banco de dados, login ou área administrativa.**

## Particularidades por ser portfólio de ilustração/editorial
- **A imagem é o produto** — priorizar telas grandes, alta resolução e pouco
  texto competindo com a arte
- Galeria precisa de **lightbox** (clique na peça → abre em tela cheia/modal
  com navegação entre as imagens do mesmo trabalho)
- Considerar **filtro por categoria** (ex: editorial, livros infantis,
  autoral, encomendas) se o volume de trabalhos justificar
- Layout tipo **masonry/grid** funciona melhor que cards uniformes, já que
  ilustrações têm proporções variadas
- Tipografia deve ser discreta — nunca competir visualmente com as ilustrações

## Stack
- **Framework:** Astro (últimas versões estáveis)
- **Estilo:** CSS nativo do Astro (scoped styles por componente), sem Tailwind
  a menos que eu peça explicitamente
- **Interatividade:** JavaScript vanilla para o lightbox/galeria — usar Astro
  Islands, nunca hidratar a página inteira. Se precisar de algo mais robusto
  para o lightbox, uma lib leve (ex: PhotoSwipe) é aceitável, mas justificar
- **Imagens:** usar `astro:assets` (componente `<Image />`) para otimização
  automática — crítico aqui, já que ilustração = arquivos pesados
- **Deploy:** Netlify ou Vercel (site 100% estático, sem SSR)
- **Sem backend.** Formulário de contato (se existir) deve usar um serviço
  externo (ex: Formspree, Web3Forms) ou `mailto:` direto — nunca criar rotas
  de servidor para isso

## Estrutura de conteúdo
Cada trabalho é uma **Content Collection** em `src/content/trabalhos/*.md`,
com frontmatter:
```yaml
title: string
categoria: string        # ex: editorial, livro infantil, autoral, encomenda
ano: number
capa: image
galeria: image[]         # imagens adicionais do mesmo trabalho, para o lightbox
descricao: string
destaque: boolean        # aparece na home?
```

## Páginas
- `/` — home: apresentação curta + galeria masonry dos trabalhos em destaque
  (com lightbox)
- `/trabalho/[slug]` — página individual de cada projeto, com galeria completa
- `/sobre` — bio, formação, processo criativo

## Convenções de código
- Componentes em PascalCase: `Header.astro`, `GaleriaMasonry.astro`,
  `Lightbox.astro`
- Mobile-first; testar em viewport de 375px antes de qualquer coisa
- Sem CSS global além de reset e design tokens (`src/styles/tokens.css`)
- Preferir semântica HTML5 (`<section>`, `<article>`, `<nav>`) a `<div>`
  genérica
- Acessibilidade: `alt` descritivo em todas as ilustrações (importante aqui,
  já que a imagem é o conteúdo principal), contraste adequado, navegação do
  lightbox por teclado (setas/Esc)
- Performance: lazy-loading em todas as imagens fora da primeira dobra

## Fora de escopo (por enquanto)
- Autenticação / área administrativa
- CMS com painel de edição
- Loja / venda de prints
- Qualquer backend em Python/Flask/Node
- Analytics além de um script simples (Plausible ou GA, se pedido)

## Preferências de trabalho
- Explicar decisões técnicas em português, de forma direta
- Ao adicionar uma dependência nova, justificar em 1 linha por que ela é
  necessária
- Rodar `astro check` antes de considerar uma tarefa concluída
