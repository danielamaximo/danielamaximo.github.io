# Especificação técnica: efeitos inspirados no Northeast Tomato

Referência: northeasttomato.com (site feito em Webflow). Adaptação para portfólio de designer de livros didáticos, em HTML, CSS e JavaScript puros, no GitHub Pages.

## 0. Como usar este documento

Os efeitos abaixo foram deduzidos do conteúdo e da estrutura da página, não de uma gravação do site em movimento. Listas repetidas, textos duplicados e blocos de formulário indicam o efeito provável, mas o comportamento exato pode ser diferente. Os valores numéricos são pontos de partida recomendados, não medidas do site original. Ajuste cerca de 20% olhando no navegador.

Use os mesmos tokens, regras gerais de movimento, regras de acessibilidade e metas de desempenho do arquivo `ESPECIFICACAO-EFEITOS.md` (seções 2, 3, 5 e 6). Este arquivo só detalha o que é específico deste site.

## 1. Visão geral dos efeitos

1. Faixa de nomes grandes em loop (os produtos viram os projetos).
2. Modal de contato com imagem.
3. Cards com texto que "rola" no hover.
4. Colagem de fotos com entrada ao rolar.
5. Seção final com imagem de fundo responsiva.
6. Sanfona de perguntas e respostas.

## 2. Faixa de nomes grandes em loop

**Comportamento:** logo abaixo do topo, os nomes das linhas de produto passam em loop contínuo, em tipografia grande. No portfólio, use as disciplinas ou coleções (Matemática, Ciências, Português, Geografia, História).

**Parâmetros:**
- Lista duplicada uma vez (cópia com `aria-hidden="true"`).
- Tipografia: `clamp(3rem, 10vw, 9rem)`, peso forte, entrelinha 1.
- Espaço entre itens: 2rem, com um separador gráfico simples entre eles (círculo de 0.4em).
- Duração: 25 a 35 s para cerca de 9 itens.
- Pausa no hover e no foco. Parada com movimento reduzido.

```html
<div class="ticker" aria-label="Disciplinas">
  <div class="ticker__track">
    <ul><li>Matemática</li><li>Ciências</li><li>Português</li><li>Geografia</li><li>História</li></ul>
    <ul aria-hidden="true"><li>Matemática</li><li>Ciências</li><li>Português</li><li>Geografia</li><li>História</li></ul>
  </div>
</div>
```

```css
.ticker{overflow:hidden}
.ticker__track{display:flex;width:max-content;animation:ticker 30s linear infinite}
.ticker ul{display:flex;gap:2rem;padding-right:2rem;list-style:none;margin:0}
.ticker li{font-size:clamp(3rem,10vw,9rem);line-height:1;font-weight:700;white-space:nowrap}
.ticker li::after{content:"";display:inline-block;width:.4em;height:.4em;border-radius:50%;background:currentColor;margin-left:2rem;vertical-align:middle}
.ticker:hover .ticker__track{animation-play-state:paused}
@keyframes ticker{to{transform:translateX(-50%)}}
```

**Aceite:** sem salto no reinício; legível em 360 px de largura; leitores de tela leem a lista uma vez só.

## 3. Modal de contato com imagem

**Comportamento:** o botão "Fale comigo" abre um formulário sobreposto à página, com uma imagem ao lado. Não troca de página.

**Parâmetros:**
- Elemento `<dialog>` com `showModal()`.
- Largura `min(94vw, 880px)`. A partir de 900 px: duas colunas, imagem com 40% à esquerda e formulário com 60%. Abaixo disso: uma coluna, com a imagem reduzida a uma faixa de 160 px de altura.
- Fundo `::backdrop` com `rgba(20,20,20,.55)`, transição de opacidade de 250 ms.
- Painel: `translateY(16px)` para `0` e opacidade 0 para 1 em 250 ms.
- Campos: nome, e-mail e mensagem (3 campos, no máximo). Rótulos visíveis acima de cada campo, nunca só placeholder.
- Linha de apoio sob o título, curta e com o prazo de resposta (por exemplo, "Respondo em até um dia útil").
- Estados do formulário: enviando (botão desativado), sucesso e erro, anunciados com `aria-live="polite"`.
- Fecha com Esc, clique no fundo e botão "Fechar". O foco volta ao botão que abriu.
- Rolagem da página travada enquanto aberto.

**Envio:** o GitHub Pages não tem servidor. Use Formspree ou Getform no `action` do formulário, com `fetch` e tratamento de erro, ou um `mailto:` como alternativa.

**Aceite:** funciona só com teclado; foco preso dentro do modal enquanto aberto; mensagem de erro diz o que fazer.

## 4. Cards com texto que rola no hover

**Comportamento:** o nome do item aparece duas vezes empilhado, e no hover o texto sobe, trocando um pelo outro. É um efeito curto, usado em títulos de card e botões.

**Parâmetros:**
- Duração: 350 ms com `--ease-out`.
- Deslocamento: 100% da altura de uma linha.
- Cartões de projeto: imagem em proporção 3:4, título abaixo, lista de formatos ou tamanhos em etiquetas pequenas.
- Só em `(hover: hover) and (pointer: fine)`. Em touch, o texto fica parado.
- Também ao receber foco por teclado.

```html
<a class="roll" href="#projeto">
  <span class="roll__in">
    <span>Matemática 6º ano</span>
    <span aria-hidden="true">Matemática 6º ano</span>
  </span>
</a>
```

```css
.roll{display:inline-block;overflow:hidden;height:1.2em;line-height:1.2}
.roll__in{display:flex;flex-direction:column;transition:transform 350ms var(--ease-out)}
.roll:hover .roll__in,.roll:focus-visible .roll__in{transform:translateY(-50%)}
```

**Aceite:** sem recorte de letras com acento; o link continua legível em movimento reduzido (sem transição).

## 5. Colagem de fotos com entrada ao rolar

**Comportamento:** na seção que mostra o processo ou o ateliê, três imagens de tamanhos diferentes aparecem em composição de colagem.

**Parâmetros:**
- Grade de 12 colunas. Imagem A: colunas 1 a 5, proporção 3:4. Imagem B: colunas 6 a 9, proporção 1:1, alinhada ao fim. Imagem C: colunas 8 a 12, proporção 4:3, com recuo vertical de 12vw.
- Entrada de cada imagem: `clip-path: inset(100% 0 0 0)` para `inset(0)` em 800 ms, uma única vez.
- Atraso entre as imagens: 120 ms.
- Parallax leve opcional, como no arquivo principal, com fatores 0.04, 0.08 e 0.12 para dar profundidade.

**Aceite:** com movimento reduzido, as imagens aparecem já completas; nenhuma imagem cobre texto em 360 px.

## 6. Seção final com imagem de fundo responsiva

**Comportamento:** o convite final ("Vamos conversar") fica sobre uma imagem de fundo, com versões diferentes por tamanho de tela.

**Parâmetros:**
- Elemento `<picture>` com três fontes: celular (até 600 px, 800 px de largura), tablet e notebook (até 1200 px, 1400 px) e telas grandes (1800 px).
- Camada escura por cima: `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.45))`, para garantir contraste de 4.5:1 no texto.
- Dois botões: ação principal (abrir o modal) e ação secundária (e-mail).
- Altura mínima: 70vh.

## 7. Sanfona de perguntas e respostas

Use a especificação de sanfona do arquivo `ESPECIFICACAO-EFEITOS.md`, seção 4.5. Perguntas sugeridas para o portfólio: tipos de projeto que aceita, prazo médio, formatos de entrega, como funciona a revisão, e se trabalha com a equipe da editora.

## 8. Ordem de implementação sugerida

1. Estrutura, tokens e tipografia.
2. Seção final com `<picture>` e contraste.
3. Faixa de nomes em loop.
4. Sanfona.
5. Cards com texto que rola.
6. Modal de contato.
7. Colagem com entrada ao rolar.
8. Passada final de acessibilidade e desempenho.

## 9. Checklist de aceite

- [ ] Funciona sem JavaScript, exceto o envio do formulário.
- [ ] Movimento reduzido desliga a faixa em loop, o texto que rola e a entrada das imagens.
- [ ] Nenhum efeito de hover é essencial em celular.
- [ ] Contraste mínimo de 4.5:1 sobre as imagens de fundo.
- [ ] Modal navegável por teclado, fecha com Esc e devolve o foco.
- [ ] Imagens em AVIF ou WebP, com `width` e `height` declarados.
