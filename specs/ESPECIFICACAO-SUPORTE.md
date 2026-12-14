# Especificação técnica: efeitos inspirados no Suporte

Referência: suportecomunica.com.br (site feito em Framer). Adaptação para portfólio de designer de livros didáticos, em HTML, CSS e JavaScript puros, no GitHub Pages.

## 0. Como usar este documento

Os efeitos abaixo foram deduzidos do conteúdo e da estrutura da página, não de uma gravação do site em movimento. Listas repetidas e blocos duplicados indicam o efeito provável, mas no Framer o texto repetido muitas vezes é só a versão para outro tamanho de tela, e não um efeito. Os valores numéricos são pontos de partida recomendados, não medidas do site original. Ajuste cerca de 20% olhando no navegador.

Use os mesmos tokens, regras gerais de movimento, regras de acessibilidade e metas de desempenho do arquivo `ESPECIFICACAO-EFEITOS.md` (seções 2, 3, 5 e 6). Este arquivo só detalha o que é específico deste site.

## 1. Visão geral dos efeitos

1. Vídeo em loop na abertura e em uma seção de conteúdo.
2. Menu em tela cheia.
3. Lista de serviços com imagem que troca.
4. Marquee de logos em duas faixas.
5. Fotos editoriais com legenda e entrada ao rolar.
6. Botão com texto que rola no hover.
7. Seletor de idioma PT / EN.

## 2. Vídeo em loop

**Comportamento:** um vídeo curto, sem som, ocupa a abertura. Outro acompanha a seção do método. No portfólio, mostre o folhear de um livro, uma página dupla se montando ou uma animação de infográfico.

**Parâmetros:**
- Atributos: `muted`, `loop`, `playsinline`, `autoplay` e `poster`.
- 6 a 10 segundos, 720p, até 3 MB, em MP4 (H.264) com versão WebM.
- Proporção de 4:5 na abertura em celular e 16:9 em tela larga, com `object-fit: cover`.
- Pausa quando sai da tela, usando `IntersectionObserver`, e quando há preferência por movimento reduzido (mostra só o poster).
- Sem informação importante dentro do vídeo: tudo que ele mostra precisa existir também em texto.

```html
<video class="loop" muted loop playsinline autoplay poster="img/poster.webp" width="1080" height="1350">
  <source src="video/folhear.webm" type="video/webm">
  <source src="video/folhear.mp4" type="video/mp4">
</video>
```

```js
const v=document.querySelector('.loop');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce){v.removeAttribute('autoplay');v.pause()}
else{new IntersectionObserver(([e])=>e.isIntersecting?v.play():v.pause(),{threshold:.25}).observe(v)}
```

**Aceite:** nenhuma rolagem trava por causa do vídeo; sem som; com movimento reduzido aparece só o poster.

## 3. Menu em tela cheia

**Comportamento:** o botão "MENU" abre um painel que cobre a tela, com os links grandes. Antes disso, o topo da página tem a navegação fixa e discreta.

**Parâmetros:**
- Cabeçalho fixo, altura de 64 px, com fundo sólido ou com `backdrop-filter: blur(8px)`.
- Painel: `position: fixed; inset: 0`, entrada com `clip-path: inset(0 0 100% 0)` para `inset(0)` em 450 ms, ou `translateY(-100%)` para `0`.
- Links: `clamp(2rem, 8vw, 5rem)`, em fila vertical, com 16 px de espaço entre eles.
- Fecha com Esc, botão "Fechar" ou clique em qualquer link. Ao fechar, o foco volta ao botão do menu.
- Foco preso dentro do painel enquanto aberto. Rolagem da página travada.
- Navegação por âncoras (`#sobre`, `#servicos`, `#metodo`, `#clientes`, `#contato`), com `scroll-behavior: smooth` e `scroll-margin-top: 80px` nas seções.

**Aceite:** funciona só com teclado; os links fecham o menu e rolam até a seção; sem rolagem do fundo.

## 4. Lista de serviços com imagem que troca

**Comportamento:** títulos grandes em lista. Ao passar o mouse ou tocar em um deles, a imagem ao lado muda e aparece uma lista numerada dos itens do serviço. No portfólio: Projeto gráfico, Diagramação, Ilustração, Infográficos.

**Parâmetros:**
- Duas colunas em telas a partir de 900 px: lista de títulos à esquerda (60%) e imagem à direita (40%), em proporção 1:1 ou 3:4.
- Título ativo com opacidade 1 e os outros com .4, transição de 300 ms.
- Troca de imagem por esmaecimento cruzado de 400 ms (as imagens ficam empilhadas, só a ativa tem opacidade 1).
- Lista numerada de 4 a 6 itens sob o título ativo; os demais ficam recolhidos.
- Em celular: sanfona, com a imagem dentro de cada item (seção 4.5 do arquivo principal), sem hover.
- Ativação por `mouseenter` em dispositivos com mouse, por clique em touch, e por foco em teclado.

```html
<ul class="svc">
  <li><button class="svc__t" data-img="a" aria-expanded="true">Projeto gráfico</button>
    <ol class="svc__l"><li>Capa</li><li>Miolo</li><li>Grade</li></ol></li>
  <li><button class="svc__t" data-img="b" aria-expanded="false">Diagramação</button>
    <ol class="svc__l"><li>Páginas-modelo</li><li>Boxes e destaques</li></ol></li>
</ul>
<div class="svc__imgs">
  <img id="img-a" src="img/a.webp" alt="" class="on">
  <img id="img-b" src="img/b.webp" alt="">
</div>
```

```css
.svc__imgs{position:relative;aspect-ratio:3/4}
.svc__imgs img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 400ms var(--ease-out)}
.svc__imgs img.on{opacity:1}
.svc__t{opacity:.4;transition:opacity 300ms}
.svc__t[aria-expanded="true"]{opacity:1}
```

**Aceite:** nunca há duas imagens visíveis com opacidade cheia ao mesmo tempo; texto alternativo da imagem ativa descreve o conteúdo; funciona por teclado.

## 5. Marquee de logos em duas faixas

**Comportamento:** a seção de clientes mostra duas faixas de logos, uma andando para cada lado.

**Parâmetros:**
- Cada faixa com a lista duplicada uma vez (cópia com `aria-hidden="true"`).
- Faixa 1: sentido normal, 45 s. Faixa 2: sentido contrário (`animation-direction: reverse`), 55 s.
- Altura dos logos: 40 a 56 px, em escala de cinza com opacidade .7 e coloridos no hover.
- Espaço entre logos: 3rem; esmaecimento de 8% nas bordas.
- Pausa no hover e no foco; parado com movimento reduzido.

Use o CSS do marquee da seção 4.2 do arquivo principal e aplique `reverse` na segunda faixa.

**Aceite:** as faixas não ficam sincronizadas (durações diferentes); sem salto no reinício do loop.

## 6. Fotos editoriais com legenda

**Comportamento:** no fim da página, fotos grandes em formato retrato, cada uma com legenda curta. No portfólio: capas ou páginas de livros publicados, com a legenda "Título, editora, ano".

**Parâmetros:**
- Três imagens em proporção 3:4 (celular: uma por vez; a partir de 900 px: três colunas com 24 px de espaço).
- Legenda abaixo da imagem, em corpo de 14 a 16 px.
- Entrada: `clip-path: inset(100% 0 0 0)` para `inset(0)` em 800 ms, uma única vez, com atraso de 120 ms entre imagens.
- Parallax leve opcional, de 0.06 (arquivo principal, seção 4.1).
- Cada foto é um link para a página do projeto, se existir.

**Aceite:** com movimento reduzido, as imagens aparecem completas; legendas sempre visíveis.

## 7. Botão com texto que rola no hover

Use o efeito "texto que rola" da seção 4 do arquivo `ESPECIFICACAO-NORTHEAST-TOMATO.md` (350 ms, só com mouse e no foco do teclado). Aplicar em botões como "Baixar portfólio" e "Entrar em contato".

## 8. Seletor de idioma PT / EN

**Parâmetros:**
- Duas páginas separadas: `index.html` (português) e `en/index.html` (inglês). No GitHub Pages não há servidor para detectar idioma, então o seletor é um link comum.
- Links `PT / EN` no cabeçalho, com o idioma atual marcado por `aria-current="page"`.
- Em cada página: `<html lang="pt-BR">` ou `<html lang="en">`, e `<link rel="alternate" hreflang="...">` apontando para a outra versão.
- Os dois links devem ter o mesmo destino relativo equivalente (a mesma seção, quando possível).

## 9. Ordem de implementação sugerida

1. Estrutura, tokens e tipografia, em versão PT.
2. Cabeçalho fixo e navegação por âncoras.
3. Menu em tela cheia.
4. Marquee em duas faixas.
5. Lista de serviços com imagem que troca (e versão sanfona para celular).
6. Fotos editoriais com legenda.
7. Vídeos em loop (por último, por serem os mais pesados).
8. Versão em inglês e passada final de acessibilidade e desempenho.

## 10. Checklist de aceite

- [ ] Funciona sem JavaScript (conteúdo legível, links de âncora funcionando).
- [ ] Movimento reduzido desliga vídeos, marquee e animações de entrada.
- [ ] Nenhum efeito de hover é essencial em celular.
- [ ] Vídeos com no máximo 3 MB cada e pausa fora da tela.
- [ ] Menu fecha com Esc e devolve o foco.
- [ ] Seletor de idioma e `hreflang` testados nas duas versões.
- [ ] Metas do Lighthouse atingidas (Desempenho ≥ 90 no mobile, mesmo com vídeo).
