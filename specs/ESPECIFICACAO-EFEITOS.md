# Especificação técnica: efeitos para portfólio de página única

Para portfólio de designer de livros didáticos, em HTML, CSS e JavaScript puros, publicado no GitHub Pages.

## 0. Como usar este documento

Os valores abaixo são pontos de partida recomendados. Não foram medidos em nenhum site de referência, porque não tive acesso ao CSS e ao JavaScript renderizados do Manna ou dos outros sites. Teste no navegador e ajuste cerca de 20% para mais ou para menos.

Cada efeito traz: comportamento, parâmetros numéricos, implementação e critério de aceite.

## 1. Stack, estrutura e publicação

- Sem build e sem framework: HTML5, CSS e JavaScript em módulos ES. Nenhuma biblioteca é obrigatória.
- Estrutura de pastas:

```
/index.html
/.nojekyll
/css/tokens.css
/css/base.css
/css/effects.css
/js/main.js
/js/parallax.js
/js/preview.js
/img/  (AVIF, WebP e JPEG)
```

- Publicação: Settings > Pages > Deploy from a branch > main, pasta /root.
- Use caminhos relativos (`img/capa.webp`, nunca `/img/capa.webp`). Em repositório de projeto, o site fica em `usuario.github.io/nome-do-repo/`, e o caminho com barra inicial quebra.
- Formulário de contato: o GitHub Pages não tem servidor. Use Formspree, Getform ou um link `mailto:`.

## 2. Tokens de design

Coloque em `tokens.css`:

```css
:root{
  --ease-out: cubic-bezier(.2,.7,.2,1);
  --dur-fast: 150ms;
  --dur-base: 300ms;
  --dur-slow: 600ms;
  --dur-hero: 900ms;
  --space: 8px;            /* base; use múltiplos de 8 */
  --gutter: max(20px, 6vw);
  --maxw: 1200px;
}
```

- Pontos de quebra: 600px, 900px e 1200px (mobile first, com `min-width`).
- Texto corrido: 16 a 18px, entrelinha 1.6, largura máxima de 65ch.
- Título principal (h1): `clamp(2.5rem, 7vw, 5.5rem)`, entrelinha 1.05.
- Tipografia: no máximo 2 famílias e 3 pesos, com `font-display: swap`.
- Contraste de texto: mínimo 4.5:1.
- Foco visível: `outline: 3px solid` com `outline-offset: 3px` em todo elemento interativo.

## 3. Regras gerais de movimento

1. Animar apenas `transform` e `opacity`. Nunca `top`, `left`, `width`, `height` ou `margin`.
2. Durações: microinteração de 150 a 300 ms, revelações de 500 a 900 ms. Nada acima de 1 s, exceto loops.
3. Fora o marquee, no máximo um movimento automático por vez na tela.
4. `prefers-reduced-motion: reduce` desliga parallax, para o marquee e o vídeo, e reduz transições para 0.01 ms.
5. `@media (hover: none)` desliga tilt 3D e prévia que segue o cursor.

```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
}
```

## 4. Efeitos

### 4.1 Parallax em moldura (o efeito do Manna)

**Comportamento:** a moldura rola normalmente e a imagem dentro dela se desloca mais devagar, como uma janela.

**Parâmetros:**
- Fator `f` entre 0.05 e 0.15. Recomendado: 0.10.
- Altura da imagem = 100% + 2 × f. Com f = 0.10, a imagem tem 120% da moldura; com f = 0.15, 130%.
- Deslocamento máximo: ±f × altura da moldura, sempre em pixels.
- Só atualiza elementos visíveis (margem de observação de 20%).

**Implementação:**

```html
<div class="frame" data-parallax="0.10"><img src="img/capa.webp" alt="Capa do livro"></div>
```

```css
.frame{position:relative;overflow:hidden;aspect-ratio:3/4}
.frame img{position:absolute;left:0;top:-10%;width:100%;height:120%;object-fit:cover;will-change:transform}
```

```js
const frames=[...document.querySelectorAll('[data-parallax]')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const visible=new Set();
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?visible.add(e.target):visible.delete(e.target)),{rootMargin:'20% 0px'});
frames.forEach(f=>io.observe(f));
let ticking=false;
function update(){
  const vh=innerHeight;
  visible.forEach(f=>{
    const r=f.getBoundingClientRect(), k=parseFloat(f.dataset.parallax);
    const p=(r.top+r.height/2-vh/2)/(vh/2+r.height/2); // -1 a 1
    f.firstElementChild.style.transform=`translate3d(0,${(-p*k*r.height).toFixed(1)}px,0)`;
  });
  ticking=false;
}
if(!reduce){
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
  addEventListener('resize',update);
  update();
}
```

Se o fator no CSS (`top` e `height`) não acompanhar o `data-parallax`, aparecerão bordas vazias. A regra é: `top = -f × 100%` e `height = 100% + 2f × 100%`.

**Aceite:** nenhuma borda vazia em nenhum ponto da rolagem; sem engasgos; sem mudança de layout; desligado com movimento reduzido.

### 4.2 Marquee de editoras ou clientes (CSS puro)

**Comportamento:** faixa de logos ou nomes em loop contínuo, sem emenda visível.

**Parâmetros:**
- Conteúdo duplicado uma vez (a segunda cópia com `aria-hidden="true"`).
- Duração: 30 a 40 s para cerca de 8 itens (aproximadamente 40 a 60 px/s). Mais itens pedem mais segundos.
- Espaço entre itens: 3rem. Altura dos logos: 40 a 56 px.
- Logos em escala de cinza com opacidade .7, e coloridos no hover.
- Pausa ao passar o mouse ou receber foco.
- Bordas esmaecidas: 8% de cada lado.

```css
.marquee{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.marquee__track{display:flex;gap:3rem;width:max-content;animation:marquee 35s linear infinite}
.marquee:hover .marquee__track,.marquee:focus-within .marquee__track{animation-play-state:paused}
.marquee__track img{height:48px;filter:grayscale(1);opacity:.7;transition:filter var(--dur-base),opacity var(--dur-base)}
.marquee__track img:hover{filter:none;opacity:1}
@keyframes marquee{to{transform:translateX(calc(-50% - 1.5rem))}}
```

O `-1.5rem` compensa metade do espaço entre as duas cópias, evitando um salto no reinício do loop.

**Aceite:** sem salto ao reiniciar; pausa ao passar o mouse; parado com movimento reduzido.

### 4.3 Lista de projetos com prévia que segue o cursor (desktop)

**Parâmetros:**
- Linha: altura mínima de 72 px, divisória de 1 px com 25% de opacidade, texto `clamp(1.4rem, 3.5vw, 2.6rem)`.
- Hover na linha: `padding-left` de 0 para 16 px em 300 ms.
- Prévia: 260 × 340 px (proporção 3:4), posicionada a 24 px à direita do cursor e centralizada na vertical.
- Seguimento suave por interpolação: `pos += (alvo - pos) × 0.15` a cada quadro.
- Entrada: opacidade 0 para 1 e escala .9 para 1 em 250 ms.
- Ativo só em `(hover: hover) and (pointer: fine)`.
- Em touch: miniatura fixa de 64 × 85 px à esquerda de cada linha, sem prévia flutuante.

**Aceite:** a prévia não sai da janela (limite nas bordas); some ao sair da lista; cada linha é um link focável por teclado.

### 4.4 Contador de projetos "01/04"

**Quando usar:** só se os projetos formarem uma sequência (como no Manna, "Case 01/04").

**Parâmetros:**
- Formato com dois dígitos e total fixo, por exemplo `01/04`.
- Atualização por `IntersectionObserver` com `threshold: 0.5`.
- Troca do número: `translateY(100%)` para `0` em 400 ms, dentro de um contêiner com `overflow: hidden`.
- O texto inicial já deve estar correto no HTML, para funcionar sem JavaScript.

### 4.5 Sanfona (detalhes do projeto ou FAQ)

**Parâmetros:**
- Botão com `aria-expanded` e `aria-controls`; área clicável mínima de 44 px de altura.
- Animação de altura sem animar `height`: `grid-template-rows` de `0fr` para `1fr`, em 300 ms com `--ease-out`.
- Ícone de + girando 45° em 300 ms.
- Opcional: apenas um item aberto por vez.

```css
.acc__panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur-base) var(--ease-out)}
.acc__panel>div{overflow:hidden}
.acc.open .acc__panel{grid-template-rows:1fr}
```

### 4.6 Modal de contato

**Parâmetros:**
- Elemento nativo `<dialog>` aberto com `showModal()`.
- Painel: largura `min(92vw, 560px)`; entrada com `translateY(16px)` para `0` e opacidade 0 para 1 em 250 ms.
- Fundo escurecido: `::backdrop` com `rgba(20,20,20,.55)` e transição de opacidade em 250 ms.
- Fecha com a tecla Esc, clique no fundo e botão "Fechar".
- O foco volta ao botão que abriu o modal.
- Rolagem da página travada enquanto aberto.

### 4.7 Capas 3D com inclinação

**Parâmetros:**
- `perspective: 900px` no contêiner.
- Rotação máxima de ±12° no eixo Y e ±9° no eixo X, proporcional à posição do cursor sobre a capa.
- Retorno ao repouso em 500 ms.
- Capa em proporção 3:4. Desligado em touch.
- Abertura ao clicar (opcional): capa gira `rotateY(-160deg)` em 800 ms, com `transform-origin: left center` e `backface-visibility: hidden`, revelando uma página dupla por baixo.

### 4.8 Grade de diagramação que se desenha (abertura)

**Parâmetros:**
- 12 colunas e 8 linhas em SVG, traço de 1 px, cor de acento com 35% de opacidade.
- Desenho por `stroke-dashoffset`, 2.2 s por linha, com atraso de 80 ms entre uma linha e a seguinte.
- Executa uma única vez e é a única animação automática do topo da página.
- Com movimento reduzido: grade já desenhada, sem animação.

### 4.9 Antes e depois

**Parâmetros:**
- Um `<input type="range">` transparente sobre a imagem (0 a 100, passo 1, valor inicial 50), com `aria-label`.
- Revelação por `clip-path: inset(0 X% 0 0)`.
- Barra divisória de 3 px com alça circular de 30 px.
- Funciona por teclado (setas) e por toque.
- Rótulos "Rascunho" e "Página final" visíveis.

### 4.10 Páginas duplas com rolagem horizontal

**Parâmetros:**
- Trilho com `display: flex`, `gap: 2rem`, `scroll-snap-type: x mandatory`.
- Cada página dupla: `flex: 0 0 min(78vw, 640px)`, proporção 3:2, `scroll-snap-align: center`.
- Fora de foco: opacidade .45 e escala .94. Em foco: opacidade 1 e escala 1, transição de 500 ms.
- Estado de foco por `IntersectionObserver` (`threshold: .7`, raiz no trilho).
- Trilho com `tabindex="0"` e `aria-label`, para rolar com as setas.
- Mostrar parte do próximo item à direita, para indicar que há mais conteúdo.

### 4.11 Números que contam (opcional)

- Contagem de 0 até o valor em 1.2 s, com desaceleração (ease-out cúbica).
- Dispara uma vez, quando 60% do elemento estiver visível.
- O valor final já fica escrito no HTML, para funcionar sem JavaScript.

### 4.12 Vídeo em loop (opcional)

- Atributos: `muted`, `loop`, `playsinline`, `autoplay` e `poster`.
- 6 a 10 segundos, 720p, até 3 MB, em MP4 (H.264) com versão WebM.
- Pausa quando sai da tela e quando há preferência por movimento reduzido (mostra só o poster).

## 5. Imagens e desempenho

- Formatos: AVIF ou WebP, com JPEG de reserva.
- Larguras de 800, 1200 e 1600 px com `srcset` e `sizes`.
- `loading="lazy"` para tudo abaixo da primeira tela; `fetchpriority="high"` na imagem principal do topo.
- Sempre declarar `width` e `height` ou `aspect-ratio`, para evitar mudança de layout.
- Peso: imagem do topo até 200 KB; imagens de projeto até 150 KB cada; carga inicial total até 2 MB.
- Metas no Lighthouse (mobile): Desempenho ≥ 90, Acessibilidade ≥ 95, CLS ≤ 0.05, LCP ≤ 2.5 s.

## 6. Acessibilidade

- Texto alternativo descritivo em toda imagem de projeto (decorativas com `alt=""`).
- Toda função de hover precisa ter equivalente por teclado e por toque.
- Links e botões com área mínima de 44 × 44 px.
- Estrutura semântica: um único `<h1>`, seções com `<h2>`, navegação em `<nav>`, conteúdo em `<main>`.
- Menu e modal navegáveis por Tab, com ordem lógica e foco sempre visível.
- Idioma declarado: `<html lang="pt-BR">`.

## 7. Checklist de aceite

- [ ] Funciona sem JavaScript (conteúdo legível, sem lacunas).
- [ ] Movimento reduzido desliga parallax, marquee, vídeo e animações de entrada.
- [ ] Nenhum efeito de hover é essencial em celular.
- [ ] Nenhum scroll horizontal indesejado na página em 360, 768 e 1440 px.
- [ ] Parallax sem bordas vazias do início ao fim da rolagem.
- [ ] Marquee sem salto no reinício do loop.
- [ ] Modal fecha com Esc e devolve o foco.
- [ ] Metas do Lighthouse atingidas.
- [ ] Links testados em `usuario.github.io/nome-do-repo/`.

## 8. Ordem de implementação sugerida

1. Estrutura HTML, tokens e tipografia.
2. Imagens otimizadas e layout responsivo, sem nenhum efeito.
3. Marquee e sanfona (os mais simples e seguros).
4. Modal de contato.
5. Lista de projetos com prévia no cursor.
6. Parallax em moldura.
7. Extras de destaque: grade que se desenha, capas 3D, antes e depois, páginas duplas.
8. Passada final de acessibilidade e desempenho.

Recomendação de contenção: escolha um efeito de destaque (por exemplo, o parallax nas capas) e deixe o resto discreto. Muitos efeitos competindo enfraquecem as imagens dos livros, que devem ser as protagonistas.
