# Análise do clone (src/clone) — Fase 0

> Fonte: `src/clone/mirror/assets.slater.app/slater/20164/60900.qo531e0.js` (≈2.700 linhas depois de formatado; é o script de animação do site), CSS do Webflow, `index.html` e as 16 screenshots.
> Só o **comportamento de movimento** é reaproveitado. Nenhum texto, imagem, fonte, logo ou layout de marca do site original entra no projeto.

## 1. Bibliotecas detectadas

| Lib | Versão no clone | Uso no clone | Decisão no projeto |
| --- | --- | --- | --- |
| GSAP | 3.15 | motor de todas as animações | **usar** `gsap` (npm, versão atual 3.x) |
| ScrollTrigger | 3.15 | reveals, scrub, pin, horizontal, troca de tema | **usar** (incluso no pacote `gsap`) |
| SplitText | 3.15 | split de chars/words/lines com máscara | **usar** (incluso e gratuito no `gsap` 3.13+) |
| CustomEase | 3.15 | curvas próprias (`Out`, `InOut`, `In`, `Ease`, `diveIn`, `horScroll`) | **usar** (incluso no `gsap`) |
| Lenis | 1.3.21 | smooth scroll global, integrado ao ticker do GSAP | **usar** `lenis` só no desktop (lerp 0.1), desligado no touch e com reduced-motion |
| Barba.js | — | transição entre páginas | **não usar** (landing de página única) |
| lottie-web | 5.12.2 | animação do logo dos créditos | **não usar** (identidade de terceiros) |
| Swiper | — | carrossel com free mode | **não usar**: carrossel com `scroll-snap` nativo + GSAP (sem dependência nova) |
| jQuery / Webflow | 3.5.1 | runtime do Webflow | **não usar** |

## 2. Tokens de movimento do clone → ritmo do projeto

| Token clone | Valor clone | Valor no projeto (AGENTS §4) |
| --- | --- | --- |
| `durS` | 0.4s | 0.3s (saídas, hovers rápidos) |
| `durM` | 0.8s | 0.5s (hovers, menu, abas) |
| `durL` | 1.2s | 0.65s (entradas) |
| `stagger` | 0.1s | 0.06s (chars: 0.02s) |
| `delayReveal` | 0.3s | 0.05s (nada de texto esperando) |
| reveal `start` | `top bottom` | `top 88%`, `once: true` |
| `Out` | cubic-bezier(.25,1,.5,1) | mantido (≈ power3.out) como `ease-out` |
| `InOut` | (.75,0,.25,1) | mantido como `ease-in-out` |
| `In` | (.5,0,.75,0) | mantido como `ease-in` |
| `diveIn` | (.6,0,0,1) | mantido no loader e nas máscaras |
| deslocamentos | `3.333rem`/`10rem` | ≤ 24px (desktop), ≤ 16px (mobile) |
| breakpoint | 992px | 768px (AGENTS) + 992px para pins longos |

## 3. Inventário de animações e interações

| # | Animação (função no clone) | Gatilho | Duração / easing / stagger (clone) | Mobile no clone | Observação |
| --- | --- | --- | --- | --- | --- |
| A1 | **Preloader** com máscara em arco que cresce e “mergulha” (`animatePreloaederIntro/Short`): `--arch-w/--arch-y` animados, barra de progresso, imagem do hero de `scale .75→1` | load (versão curta se `sessionStorage.hasVisited`) | ~6s intro / ~3s curta; `loaderEase`, `diveIn` | mesma, máscara mais larga | Longo demais para o AGENTS (≤ 0.6s). Fica só a ideia da máscara que abre. |
| A2 | **Split text “A”** (`animateTextA`): chars com `rotateX 90→0`, `x 10rem→0`, opacity | reveal/scroll | 1.2s, stagger 0.1, `Out` | igual | Efeito 3D forte, bom para palavras curtas (eyebrows). |
| A3 | **Split text “H”** (`animateTextH`): chars `yPercent 50→0`, `rotateY 90→0`, opacity | reveal/scroll, hover em cards | 1.2s, stagger 0.05, `Out` | igual | Para títulos. |
| A4 | **Linhas com máscara “P”** (`animateTextP`): SplitText `lines` + `mask: 'lines'`, `yPercent 110→0` | reveal/scroll | 1.2s, stagger 0.1, `Out` | igual | Parágrafos e títulos longos: o reveal mais elegante do clone. |
| A5 | **Container fade-up** (`animateCtn`): opacity + `y 3.3rem→0` | reveal/scroll | 1.2s, stagger 0.1 | `y 11.5rem` | Botões, cards, blocos. |
| A6 | **Linha que se desenha** (`animateLine`): `clip-path inset(0 0 100% 0)→inset(0)` | reveal/scroll | 1.2s, `Out` | igual | Fios finos verticais/horizontais. |
| A7 | **Slide de imagem com máscara diagonal** (`animateSlide`): `clip-path polygon` diagonal + imagem `scale 1.5, xPercent 25→0` | reveal/scroll, troca de aba/slider | 1.2s, `InOut` | igual | Base para a máscara do `appImageMask`. |
| A8 | **Parallax de imagem** (`initAllParallax`): `[data-parallax=img]` `yPercent -15→15`; `img-in`, `img-out`; `ctn-up/down` `±10%` | scroll, `scrub: 0.5` | linear | pode ser desligado por `data-mob="off"` | `appParallax`. |
| A9 | **Hero “scroll area”** (`initTranistionFlow` hero): fundo sobe e escala `1→2` com `transformOrigin 50% 75%` enquanto o conteúdo sobe | scroll, `scrub: true` | — | só o zoom | `appImageZoom` (zoom ao sair do hero). |
| A10 | **Espaçamento de palavras no scroll** (`benefits-intro`): `wordSpacing 0→10rem` | scroll, scrub | — | igual | Não usar (anima layout, custa caro). Troca: reveal palavra a palavra com opacity. |
| A11 | **Bloco que surge com escala** (`loc-info`, `footer`): `opacity 0, scale .75→1` + textos revelados `onEnter` e escondidos `onLeaveBack` | scroll `top 30%`, scrub 0.5 | — | igual | Usado no CTA final. |
| A12 | **Scroll horizontal pinado** (`loc-scroll-area`): track com `x: -(scrollWidth - width)`, altura do container = scrollWidth; títulos em linhas com `xPercent` alternado (`wrap([-5,25,-15])`); reveals internos com `containerAnimation` | scroll, scrub 0.25, `horScroll` | — | **desligado** < 992px (vira scroll nativo) | Base para o `appHorizontalScroll` (resultados no desktop, opcional). |
| A13 | **Desenho com clip-path** (`img.loc-path`): `inset(0 100% 0 0)→inset(0)` | entra na tela (também dentro do horizontal) | 2.4s, `Out` | igual | `appDrawSvg`/linha do “Como funciona”. |
| A14 | **Zoom de fundo ao entrar** (`loc-w`): `scale 1.15→1` | scroll, scrub 0.25 | — | igual | Imagem da seção “Lentes em resina”. |
| A15 | **Zoom de saída** (`amen-scroll-area`): lista `scale 1→2` + `opacity 1→0` | scroll, scrub | `In` | igual | Transição entre manifesto e lentes (discreta). |
| A16 | **Máscara em arco que abre** (`arch-scroll-area`): 2 polígonos `clip-path` se afastando, depois `scale 1→1.84`, conteúdo `scale .75→1`, textos `onEnter` | scroll, scrub, `start 30% top` | — | **desligado** < 992px | Inspira a seção **“Camada por camada”** (pin + scrub). Sem a forma em arco do original. |
| A17 | **Clip de saída no footer** (`[data-footer-clip]`): conteúdo anterior `inset(0)→inset(8% 22%)` enquanto o footer surge com escala | scroll, scrub 0.5 | — | `inset(4% 32%)` | Fechamento do CTA final para o footer. |
| A18 | **Troca de tema do header** (`initThemeChange`): cada elemento `[data-theme]` troca `theme_on-light/dark/color` quando passa sobre seções `[data-bg]` | scroll | instantâneo (CSS transition) | igual | `appBgShift` + header que muda de cor. |
| A19 | **Snap de seções** (`initSnapSections`) | fim do scroll (Lenis) | `durL` | desktop | **Não usar** (atrapalha a leitura e a acessibilidade). |
| A20 | **Barra de progresso lateral** (`data-s-bar`): `--progress` + contador `00–100`, arrastável | scroll | — | desktop | Opcional: fio fino de progresso no header (sem contador). |
| A21 | **Hover de nav** (`initNavItemHover`): duas cópias do texto, chars sobem/entram com `yPercent ±100` e stagger por posição | mouseenter/leave | 0.8s, `Ease` | — | Âncoras do header. |
| A22 | **Hover de link** (`initLinkHover`): chars giram (`rotateY`) + sublinhado `scaleX 1→0→1` com troca de origem | hover | 0.8s, `Out` | — | Links do footer/rodapé de seção. |
| A23 | **Botão circular** (`initBtnCircleHover`): arcos SVG `stroke-dasharray` crescem de 4% a 50% | hover | 0.8s, `InOut` | — | CTA circular “Ver resultados” (desktop). |
| A24 | **Magnético** (`initMagneticEffect`): botão segue o cursor `±25/16em`, volta com `elastic.out` | mousemove | 1.6s, `power4.out` | desligado | CTA principal no desktop (elástico mais curto: 0.8s). |
| A25 | **Card com info no hover** (`initCardParts`): título (H), parágrafo (P) e linha revelados no hover | hover | durL | — | Cards de tratamentos. |
| A26 | **Acordeão** (`initAccordion`): `height 0→auto`, ícone `+` gira -45°, texto P e ctn revelados, um aberto por vez | click | 1.2s, `Out` | igual | FAQ (com `<details>`/botões ARIA, respostas no HTML). |
| A27 | **Slider** (`initSlider`): troca com máscara diagonal (A7) + textos H/P/ctn, autoplay 6s com barra de progresso | click/auto | — | igual | **Sem autoplay** (AGENTS). Depoimentos, se houver. |
| A28 | **Abas com crossfade** (`initTabs`, `initTabsHero`, `initTabsHilight`): conteúdo antigo esconde (H/P/slide), novo revela; indicador desliza `x/width` | click | 0.8s, `InOut` | igual | Unidades Barra / Nova Iguaçu. |
| A29 | **Menu em modal** (`initModalMenu`): overlay `opacity`, ícone em X por rotação ±45°, textos A/H/P/ctn revelados, header vira tema escuro, `lockScroll` | click, Esc | 0.8–1.2s | igual | Menu mobile em tela cheia (+ trap de foco). |
| A30 | **Modal CTA** (`initModalCta`): container `scale 0, rotateX -90, rotate -25 → 0` | click, Esc | 1.2s | igual | Mini-seletor de unidade do WhatsApp (versão sutil: `y 12px`, opacity). |
| A31 | **Tooltip flutuante** (`initFloatingTips`): segue o cursor com `power3` 2.4s | hover | — | desktop | Dica “Passe o mouse para ver o resultado” no before/after. |
| A32 | **Lightbox + zoom** (`initLightbox`, `initImageZoom`): fade + `scale .5→1`, navegação por setas, pinch no mobile | click | 0.8s | pinch zoom | Opcional para a galeria. |
| A33 | **Filtro com recontagem** (`initFilter`): lista some (0.4s), filtra, volta com `y 10rem→0`; contador animado | click | 1.2s | igual | Filtros do portfólio (Todos · Lentes · Restauração · Preenchimento). |
| A34 | **Logo girando com velocidade do scroll** (`initLogo`) | ticker + velocidade do Lenis | — | — | **Não usar** (é identidade do original). |
| A35 | **Vídeo play/pause pela viewport** | scroll | — | — | Usar só se houver vídeo da Drª. |
| A36 | **Cookies** (`initCookies`): painel sobe `yPercent 100→0` | load | — | — | Só se houver analytics/cookies. Hoje não há. |

## 4. Mapeamento: animação → seção → diretiva Angular

| Seção (Fase 2) | Animações do clone | Diretiva(s) | Ajuste ao ritmo do AGENTS |
| --- | --- | --- | --- |
| **Loader** (opcional) | A1 (só a ideia da máscara) | `appLayerReveal` na logo | No máximo 0.6s, só na primeira visita (`sessionStorage`), nunca bloqueia o LCP. Proposta: **sem loader**. A logo do header se forma em camadas em 0.5s. |
| **Header** | A18, A21, A20, A29 | `appBgShift` (tema do header), hover de nav próprio | Troca de tema instantânea (transition 0.3s). Esconde ao descer e mostra ao subir. Menu mobile com A29 em 0.5s. |
| **Hero** | A4/A3 (título), A7 + A9 (imagem) | `appLayerReveal` (imagem, entrada), `appSplitText` (slogan: linhas com máscara, “naturalidade” em itálico por último), `appImageZoom` (saída) | Entrada 0.6s, stagger 0.05, delay 0. O h1 e o CTA aparecem já no primeiro frame, com fade curto. |
| **Manifesto** | A10 → substituído; A18 | `appSplitText` modo `words` + `scrub: 0.6`; `appBgShift` (pérola → marfim) | Palavras passam de opacity .15 para 1 com scrub. Nada de `wordSpacing`. |
| **Lentes em resina** | A14, A8, A4, A5 | `appParallax` (imagem), `appReveal` (blocos), `appSplitText` | Parallax ±8% (desktop) / ±4% (mobile). |
| **Camada por camada** ⭐ | A16 (pin + máscara + escala), A11 | `appPinSection` + `appLayerReveal` com `scrub: 0.8` | Desktop: pin por ~150% da viewport, 3–4 camadas se assentam e um rótulo aparece por camada. < 992px: sem pin, 2 camadas com reveal sequencial. |
| **Resultados** ⭐ | A12 (horizontal, opcional), A33 (filtros), A31 (tooltip), A7 | `appHorizontalScroll` (só desktop ≥ 992px e com ≥ 4 casos), `appReveal`; o `before-after-reveal` usa a lógica de camadas | Com poucos casos: grid editorial 4:5. No mobile: carrossel com scroll-snap. |
| **Outros tratamentos** | A25, A5, A8 | `appReveal` (stagger 0.06), zoom no hover via CSS (`transform: scale(1.03)`) | — |
| **A Drª. Letícia** | A7 (máscara diagonal), A8 | `appImageMask` + `appParallax` | Máscara em 0.7s com `diveIn`. |
| **Como funciona** | A6, A13 | `appPinSection` (desktop), `appDrawSvg` (linha), `appReveal` | Números 01–04 em reveal. Linha desenhada com scrub. Mobile sem pin. |
| **Unidades** | A28 | abas acessíveis (role=tablist) + crossfade/máscara 0.5s | Indicador desliza (A28 hilight). |
| **Depoimentos** | A27 sem autoplay | `appReveal` | Só se `enabled`. |
| **FAQ** | A26 | acordeão próprio (botão + região ARIA) | 0.45s, respostas sempre no HTML. |
| **Contato / CTA final** | A11, A17 | `appLayerReveal` (camada final), `appReveal` | Escala .96→1 (não .75). |
| **Footer** | A17, A22 | `appReveal`, hover de link | — |
| **CTAs** | A23, A24 | `appMagnetic` (desktop, opcional) | Elástico curto (0.8s). |

### Diretivas previstas (`src/app/core/animations/`)

`scroll-animation.service.ts` (registra GSAP, ScrollTrigger, SplitText e CustomEase, cria os eases `Out/InOut/In/diveIn`, liga o Lenis no desktop, `matchMedia` para mobile e reduced-motion, refresh no resize com debounce) e as diretivas `appReveal`, `appSplitText`, `appParallax`, `appImageMask`, `appImageZoom`, `appLayerReveal`, `appPinSection`, `appHorizontalScroll`, `appBgShift`, `appDrawSvg` e `appMagnetic`. Cada uma usa `afterNextRender` + `runOutsideAngular`, faz `gsap.context()` e `revert()` no `DestroyRef` e cai para estado final visível com `prefers-reduced-motion`. **`appMarquee` não é necessária**: o clone não tem marquee.

## 5. Como o `appLayerReveal` se combina com as máscaras do clone

O clone revela imagens com **uma** máscara (`clip-path` diagonal em A7, `inset` em A6/A13, polígonos em A16). O `appLayerReveal` faz a mesma coisa em **camadas**:

1. A diretiva duplica o elemento visual (a mesma `<img>`, ou um `background-image` com a mesma URL já em cache) em 3 camadas no desktop e 2 no mobile, com `aria-hidden="true"` nas cópias. Nenhum arquivo extra é baixado.
2. Estado inicial: cada camada `k` tem `opacity` 0.25–0.5, `y` = 8–16px × k e `clip-path: inset(100% 0 0 0)`, a mesma máscara de baixo para cima do A6.
3. Entrada (`once`): as camadas abrem a máscara em sequência (stagger 0.08s), sobem para `y: 0` e ganham opacidade. A última camada é a imagem real, nítida. As cópias somem (opacity 0) e o DOM fica limpo, em ≤ 0.7s.
4. Modo `scrub` (seção “Camada por camada”): a mesma timeline fica ligada ao ScrollTrigger com pin. Os rótulos (termos a aprovar) entram com o A4 a cada camada.
5. Títulos: as camadas são cópias do texto com `aria-hidden`, deslocadas 6–10px e em opacidade baixa, que se assentam sobre o texto real (que nunca fica escondido para leitores de tela).
6. Reduced-motion: nenhuma cópia é criada e a imagem aparece direto.

## 6. Inventário de imagens (`public/`)

**Não existe `public/casos/`.** Os casos estão em `public/` como **montagens do Instagram**: um único arquivo com o ANTES em cima e o DEPOIS embaixo, com a assinatura “Letícia Oliveira” aplicada sobre a foto do depois.

| Arquivo | Dimensões | O que é | Tipo | Tratamento | Seção sugerida | Situação |
| --- | --- | --- | --- | --- | --- | --- |
| `Retrato Profissional com Cabelo Balayage.png` | 1122×1402 (4:5) | Retrato da Drª., fundo preto | retrato | — | A Drª. (alternativa) / og-image | ok (renomear para kebab-case) |
| `snapinsta-1795800447596.jpg` | 2496×3328 (3:4) | Retrato da Drª., blazer, fundo cacau | retrato | — | **A Drª.** (principal) | ok |
| `snapinsta-1795800653354.jpg` | 1440×1911 (3:4) | Drª. sentada no consultório, luz natural, sorrindo | retrato/ambiente | — | **Hero** (luminosa) ou Unidades | ok. Os balões dourados ao fundo podem precisar de recorte. |
| `snapinsta-1795800586634.jpg` | 2528×3160 (4:5) | Drª. com um homem, corpo inteiro | retrato em dupla | — | ? | **perguntar quem é** |
| `snapinsta-1795800590742.jpg` | 3276×4096 (4:5) | Drª. com o mesmo homem, meio corpo | retrato em dupla | — | ? | **perguntar quem é** |
| `snapinsta-1795800492597.jpg` | 754×942 (4:5) | Close de sorriso finalizado (paciente), com assinatura | resultado solto | lentes (provável) | Galeria / hero alternativo | aguardando autorização. Baixa resolução. |
| `snapinsta-1795800685106.jpg` | 1080×1080 | ANTES/DEPOIS empilhados (arcada superior) | par (montagem) | lentes (provável) | Resultados | aguardando autorização. Precisa separar em 2 imagens. |
| `snapinsta-1795800724325.jpg` | 1440×1440 | ANTES/DEPOIS empilhados | par (montagem) | lentes (provável) | Resultados | aguardando autorização. Separar. |
| `snapinsta-1795800749744.jpg` | 2528×3370 | ANTES/DEPOIS empilhados (paciente com barba) | par (montagem) | lentes (provável) | Resultados | aguardando autorização. Separar. |
| `snapinsta-1795800790998.jpg` | 2448×3060 | ANTES/DEPOIS empilhados (paciente com barba grisalha, dentes desgastados) | par (montagem) | lentes ou restauração | Resultados | aguardando autorização. Separar. |
| `snapinsta-1795800535454.jpg` | 3278×4096 | Arte do Instagram: “a tela / a artista / a obra de arte” (antes, retrato, depois) com textos sobre a imagem | arte de post | — | **não usar como caso** (texto e retrato sobre a foto clínica) | descartar do portfólio |
| `favicon.ico` | — | favicon padrão do Angular | — | — | — | será substituído |

**Separar as montagens (feito na Fase 1):** cada montagem foi separada ao meio em `<slug>-antes.webp` e `<slug>-depois.webp` com **as mesmas dimensões**, sem mexer no conteúdo. Enquanto não houver autorização, os arquivos ficam em `source-images/casos-aguardando-autorizacao/` (fora de `public/`, para não serem publicados nem por URL direta). A assinatura “Letícia Oliveira” fica gravada na foto do depois; pela regra do AGENTS, a identificação com CRO vai em HTML por cima.

**Não há casos de restauração estética nem de preenchimento labial identificáveis.** Os filtros do portfólio ficam desligados até haver casos suficientes.

**Fotos que faltam ou conviriam:** close de sorriso natural em luz natural para o hero (com autorização), fotos dos consultórios da Barra e de Nova Iguaçu (fachada/recepção), detalhes de textura (resina, ferramentas de escultura sem procedimento), uma foto horizontal da Drª. para a og-image (1200×630) e casos de restauração e de preenchimento labial.
