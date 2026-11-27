# AGENTS.md — Drª. Letícia Oliveira · Lentes em Resina

Guia de trabalho para qualquer agente de IA (Claude, Codex, Cursor etc.) neste repositório. Leia este arquivo inteiro antes de qualquer alteração.

## 1. Visão geral do projeto

Landing page da Drª. Letícia Oliveira, cirurgiã-dentista com foco em lentes em resina estratificada, com atendimento na Barra da Tijuca e em Nova Iguaçu (RJ).

| Item | Valor |
| --- | --- |
| Nome de exibição | Drª. Letícia Oliveira — Lentes em Resina |
| Profissional | Drª. Letícia Oliveira, Cirurgiã-Dentista — CRO-RJ 48900 |
| Especialidade registrada | TODO: ver a seção 6 antes de usar "Especialista em lentes em resina" |
| Slogan | "Excelência e naturalidade em lentes de resina." |
| Tratamentos confirmados | Lentes em resina estratificada (carro-chefe) · Restauração estética · Preenchimento labial |
| Locais | Barra da Tijuca e Nova Iguaçu (RJ). Endereços, dias de atendimento e WhatsApp de cada unidade: TODO |
| Clínica (pessoa jurídica) | TODO: nome, EPAO e responsável técnico, se houver |
| Instagram | TODO |
| Idioma | Português do Brasil (pt-BR) |
| Objetivo do site | Mostrar a qualidade e a naturalidade do trabalho (o portfólio de casos é a estrela), gerar confiança e levar a pessoa a agendar uma avaliação pelo WhatsApp na unidade mais próxima |
| Tom | Sofisticado, confiante, acolhedor e honesto. Valoriza a naturalidade: sorrisos que parecem dentes de verdade, não "dentes de porcelana branca" |

### Conceito: "camada por camada"

A lente em resina estratificada é construída em camadas (como dentina e esmalte), à mão, até chegar a um resultado natural. O site traduz isso:

- **animação de assinatura `appLayerReveal`**: imagens e títulos se formam em camadas translúcidas que se sobrepõem (3–4 planos com opacidade e deslocamento leves, que se assentam até formar a imagem nítida);
- **artesania e precisão**: linhas finas, detalhes em close (textura, translucidez, brilho natural), ritmo calmo;
- **naturalidade**: nada de branco artificial; tons de pérola e marfim.

O diferencial do projeto são as animações de scroll. Elas vêm do site de referência clonado em `src/clone`. Trate essa parte como prioridade número um, sem abrir mão de desempenho, acessibilidade e SEO. O movimento deve ser elegante e fluido, mas rápido (ver seção 4: as entradas não podem fazer o site parecer lento).

## 2. Stack e convenções

- Angular (versão do `package.json`, não faça downgrade nem upgrade de versão maior sem pedir) com TypeScript em modo strict.
- Standalone components, signals, `inject()`, control flow nativo (`@if`, `@for`, `@defer`) e `OnPush`.
- SSR e prerender com `@angular/ssr` (se ainda não estiver instalado: `ng add @angular/ssr`) e prerender da rota `/`.
- Estilos em SCSS, com design tokens em CSS custom properties (`src/styles/_tokens.scss`). Sem Bootstrap ou Tailwind, a não ser que o usuário peça.
- Imagens com `NgOptimizedImage` (`ngSrc`, `srcset`/`sizes` responsivos, `priority` só na imagem do hero), em WebP/AVIF.
- Nomes de arquivos em kebab-case. Nomes de classes, variáveis e código em inglês. Todo o texto visível em português.
- Não adicione dependências sem justificar. Bibliotecas de animação são aceitas só se o clone já usar a mesma.

### Estrutura de pastas esperada

```
src/
├── app/
│   ├── core/
│   │   ├── animations/        # serviço e diretivas de scroll (port do clone)
│   │   ├── seo/               # SeoService, JSON-LD
│   │   ├── contact/           # whatsapp.service.ts
│   │   └── data/              # site-content.ts, cases.ts, locations.ts, testimonials.ts
│   ├── sections/              # hero, manifesto, resin-veneers, layers, treatments, cases, doctor, journey, locations, faq, contact
│   ├── shared/                # header, footer, whatsapp-button, whatsapp-fab, location-selector, before-after-reveal, ícones
│   └── app.*.ts
├── clone/                     # SOMENTE REFERÊNCIA, nunca entra no bundle
└── styles/
public/                        # logo, fotos da Drª., consultórios, favicon, og-image, robots.txt, sitemap.xml
└── casos/                     # pares <slug>-antes.(jpg|webp) e <slug>-depois.(jpg|webp)
docs/
└── clone-analysis.md          # gerado pelo agente na Fase 0
```

## 3. A pasta `src/clone` (referência)

Só para estudo. Nunca importe, referencie ou empacote arquivos de `src/clone` no app. Garanta que ela fique fora do build:

- em `tsconfig.app.json`: `"exclude": ["src/clone/**"]`;
- não inclua `src/clone` em `assets` nem em `styles`.

Aproveite apenas o comportamento de movimento e de interação: timings, easings, sequências e padrões de scroll (pin, parallax, reveal, split text, máscara de imagem, scrub, scroll horizontal, troca de cor de fundo, zoom, marquee, smooth scroll, loader, transições de menu e hovers).

Não copie a identidade do site original: nenhum texto, imagem, logo, fonte licenciada ou layout idêntico de marca.

Antes de programar qualquer seção, gere `docs/clone-analysis.md` (ver `PROMPT.md`, Fase 0).

Código minificado do clone deve ser reescrito em TypeScript limpo e tipado.

## 4. Animações de scroll (prioridade máxima)

### Arquitetura

Centralize em `src/app/core/animations/`:

- `scroll-animation.service.ts`: inicializa a biblioteca (ex.: GSAP + ScrollTrigger, Lenis), registra plugins, faz o refresh;
- diretivas reutilizáveis, por exemplo `appReveal`, `appParallax`, `appSplitText`, `appPinSection`, `appImageMask`, `appLayerReveal`, `appImageZoom`, `appHorizontalScroll`, `appBgShift`, `appMarquee`, `appDrawSvg`, configuráveis por `input()`.

### Animação de assinatura: `appLayerReveal` ("camada por camada")

- A imagem (ou o título) é renderizada em 3–4 camadas sobrepostas: cópias com `opacity` baixa, leve deslocamento (y de 8–16px) e um `clip-path` progressivo.
- No scroll, as camadas se assentam uma sobre a outra até formar a imagem nítida, sugerindo a resina sendo aplicada em camadas.
- Rótulos discretos podem acompanhar (ex.: "dentina", "esmalte", "brilho"), só se a Drª. aprovar os termos.
- Use no hero (entrada) e na seção "Camada por camada" (pin com scrub).
- Implementação leve: camadas são elementos CSS da mesma imagem (sem baixar arquivos extras), animando só `transform`, `opacity` e `clip-path`. No mobile, use 2 camadas.

### Ritmo (rápido e fluido)

- Entradas entre 0.4s e 0.7s, stagger de 0.04–0.08s, deslocamentos ≤ 24–30px, easing `power2.out`/`power3.out`.
- Gatilhos cedo (`start: "top 85%"` a `"top 90%"`) e `once: true` nos reveals de entrada.
- Nenhum texto importante espera mais de ~0.3s para começar a aparecer.
- Hero visível de imediato: loader (se houver) ≤ 0.6s, nunca atrasando o LCP.
- Smooth scroll (Lenis, se houver) leve (lerp 0.1–0.12) no desktop e desligado no celular (rolagem nativa).
- Scrub e parallax suaves (`scrub: 0.5–1`) e mais discretos no mobile.

### Regras obrigatórias

- **Compatível com SSR**: nada de `window`, `document` ou `gsap` no servidor. Use `afterNextRender()` ou `isPlatformBrowser()`.
- **Fora da zona do Angular**: use `NgZone.runOutsideAngular()` nos loops e listeners de scroll.
- **Limpeza**: destrua tudo no `DestroyRef.onDestroy` (`gsap.context()` + `ctx.revert()`).
- **Conteúdo visível sem JS**: o estado inicial "escondido" só é aplicado depois que o JS iniciar (ex.: classe `.js-anim` no `<html>`).
- **`prefers-reduced-motion: reduce`**: sem parallax, pin, scrub, zoom, marquee, camadas e smooth scroll; conteúdo direto ou com um fade curto.
- **Desempenho**: anime só `transform`, `opacity` e `clip-path`. Meta: 60 fps num celular intermediário. O público vem do Instagram, no celular.
- **Sem CLS**: use `aspect-ratio` nas imagens.
- **Mobile**: abaixo de 768px, pins longos e scroll horizontal viram reveals ou carrossel com swipe.
- **Âncoras**: os links do menu rolam até a seção certa, compensando o header fixo, e o foco vai para a seção.

## 5. Design

**Direção de arte**: estética odontológica de alto padrão, editorial e luminosa. Muito respiro, fotos com luz natural, closes de sorrisos naturais e de detalhes (textura, translucidez), linhas finas e camadas translúcidas como elemento gráfico.

**Paleta**: extraia do logo em `public/`. Sem logo, proponha:

- pérola/off-white (`#FAF8F5`) e marfim (`#F1ECE4`) de base;
- nude rosado suave para áreas de apoio;
- um tom profundo (grafite quente ou cacau) para texto e CTAs;
- um detalhe dourado fosco discreto (o 🥇 da bio), sem brilho exagerado.

Nada de azul hospitalar nem branco puro em grandes áreas. Mostre a paleta ao usuário na Fase 0.

**Tipografia**: uma serifada editorial refinada para títulos (ex.: Cormorant Garamond, Bodoni Moda ou Playfair Display), com itálico pontual em palavras como "naturalidade", e uma sans leve e legível para o texto (ex.: Jost, Manrope ou Inter), com `font-display: swap` e fontes locais. Títulos fluidos com `clamp()` e corpo de texto com no mínimo 16px.

**Imagens**: use somente as de `public/`. Liste-as antes de usar. Nunca invente caminhos. Nada de imagens de procedimento em andamento, sangue, agulhas ou close de boca aberta com instrumentos.

### Hero no celular (obrigatório)

Toda a hero cabe na área visível, sem nada escondido atrás da barra do navegador (Safari/Chrome):

- `min-height: 100svh` (com fallback `100vh`), nunca `100vh` puro no mobile;
- `padding-bottom: calc(<espaço> + env(safe-area-inset-bottom))`;
- meta viewport com `viewport-fit=cover`;
- pelo menos ~80–100px livres na parte de baixo.

Na hero mobile: eyebrow, h1, uma frase curta (até ~90 caracteres) e o CTA de WhatsApp. Textos mais longos ficam na seção seguinte.

Foto limitada (ex.: `max-height: 42svh`, `object-fit: cover` focando no sorriso/rosto) ou atrás do título com overlay.

Teste em 375×667, 390×844, 430×932 e 360×800.

### Responsividade

Teste em 320, 375, 414, 768, 1024, 1280, 1440, 1920 e 2560px. Mobile-first, áreas de toque com no mínimo 44×44px e sem rolagem horizontal involuntária.

### Favicon

Gerado a partir do monograma/símbolo da logo em `public/` (de preferência SVG):

- `favicon.ico` (16/32/48), `favicon.svg` (com variação para modo escuro, se necessário), `apple-touch-icon.png` 180×180 com fundo da marca, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`;
- `site.webmanifest` e links no `index.html` com `?v=1`;
- sem o favicon padrão do Angular.

Se só houver PNG, recorte só o símbolo e avise que o SVG é o ideal.

## 6. Conteúdo e ética do CFO (obrigatório)

A publicidade segue o Código de Ética Odontológica (Res. CFO-118/2012), a Res. CFO-196/2019 (imagens de diagnóstico e conclusão), as normas do CFO sobre Harmonização Orofacial, a Lei 5.081/1966, o Código de Defesa do Consumidor e as regras da Anvisa sobre propaganda de medicamentos.

### Identificação obrigatória (rodapé, seção da Drª., contato e cada unidade)

- Drª. Letícia Oliveira — Cirurgiã-Dentista — CRO-RJ 48900
- Clínica/consultório de cada unidade, se for pessoa jurídica: nome, EPAO e responsável técnico (TODO).

### "Especialista em lentes em resina": atenção

"Lentes em resina" é uma técnica/tratamento, não uma especialidade do CFO. A especialidade relacionada é a Dentística (e, para o preenchimento labial, a Harmonização Orofacial). Pelo CFO, "especialista" só pode ser usado com a especialidade registrada no CRO.

Não use "Especialista em lentes em resina" até o usuário confirmar se há especialidade registrada (e qual, com o número).

Alternativas seguras:

- "Dedicada às lentes em resina";
- "Atuação em lentes em resina estratificada";
- "Especialista em Dentística — CRO-RJ 48900 · [nº]" (se registrada).

### Proibido

- prometer resultado ("sorriso perfeito", "resultado garantido", "dura para sempre", "sem dor") e superlativos ("a melhor de Nova Iguaçu", "nº 1"). Não use medalhas 🥇 nem selos sugerindo ranking ou prêmio, a menos que haja um prêmio real e confirmado;
- "sem desgaste" como regra: a necessidade de desgaste depende do caso. Use "desgaste mínimo ou nenhum, conforme a avaliação" somente se a Drª. confirmar;
- citar marcas comerciais de resinas ou de preenchedores. No preenchimento labial, use o nome genérico (ácido hialurônico), em tom informativo;
- preços, descontos, promoções, parcelamento, "avaliação grátis", sorteios e brindes;
- comparação com outros profissionais.

### Portfólio: antes e depois (a estrela do site)

A Res. CFO-196/2019 permite imagens de diagnóstico e conclusão do próprio profissional, com nome e número de inscrição. Os casos só entram se o usuário confirmar, para cada par:

- caso da própria Drª. Letícia;
- autorização por escrito do paciente para uso em publicidade;
- fotos sem edição, filtro, retoque ou IA, com a mesma luz, ângulo e enquadramento.

Regras de exibição:

- Cada imagem exibe **Drª. Letícia Oliveira — CRO-RJ 48900**, em HTML/CSS sobre a imagem, sem alterar o arquivo.
- Legenda informativa: tratamento realizado (ex.: "Lentes em resina estratificada — 8 dentes", só com dados confirmados) e "Resultados variam de pessoa para pessoa".
- Dados em `src/app/core/data/cases.ts`:

```ts
export interface TreatmentCase {
  slug: string;
  treatment: 'lentes-resina' | 'restauracao-estetica' | 'preenchimento-labial';
  title: string;              // ex.: 'Lentes em resina estratificada'
  before: string;             // '/casos/<slug>-antes.webp'
  after: string;              // '/casos/<slug>-depois.webp'
  width: number;              // as duas imagens com as MESMAS dimensões
  height: number;
  altBefore: string;
  altAfter: string;
  caption: string;
  consentConfirmed: boolean;  // só renderiza se true
  enabled: boolean;
}
```

- O agente verifica se cada par existe e tem as mesmas dimensões e proporção. Se não tiver, recorta/redimensiona o par de forma idêntica (sem alterar o conteúdo) e avisa.
- Imagens soltas do trabalho (sem par antes/depois) podem ir numa galeria de resultados, com as mesmas regras de autorização e identificação.

### Componente `before-after-reveal` (`shared/before-after-reveal`)

Por padrão mostra o ANTES; ao passar o mouse, revela o DEPOIS.

**Desktop** (`hover: hover` + `pointer: fine`):

- as duas imagens ficam sobrepostas com o mesmo `aspect-ratio`;
- o DEPOIS é revelado em camadas: 2–3 faixas translúcidas que varrem a imagem em sequência rápida (~0.6s no total), seguindo o conceito "camada por camada";
- modo comparação opcional: com o mouse parado, a posição horizontal do cursor controla a cortina (`gsap.quickTo`);
- ao sair, volta ao ANTES (~0.4s);
- rótulos "Antes"/"Depois" discretos e a dica "Passe o mouse para ver o resultado", que some após a primeira interação.

**Toque**: tocar alterna, com um botão visível "Ver depois"/"Ver antes". Nunca alterna sozinho em loop (no máximo uma demonstração única ao entrar na tela, desligada com `prefers-reduced-motion`).

**Teclado e leitor de tela**:

- foco revela o DEPOIS e Enter/Espaço alternam;
- setas movem a cortina no modo comparação (`role="slider"`, `aria-valuenow`);
- `alt` próprio em cada imagem e `aria-live="polite"` anunciando a troca.

**`prefers-reduced-motion`**: troca instantânea.

**Desempenho**: ANTES e DEPOIS com carregamento lazy conjunto, perto da viewport, para não haver atraso no hover; sem CLS.

### Depoimentos

Só com textos reais fornecidos pelo usuário (ex.: avaliações do Google):

- texto fiel, só com grafia corrigida, e trechos que mencionem preço removidos com "(…)";
- nome como primeiro nome + inicial;
- flag `enabled` em `testimonials.ts`. Nunca invente. Sem `Review`/`AggregateRating` no JSON-LD.

### Dados que não podem ser inventados

Nunca invente: especialidade e número de registro, formação, cursos, anos de experiência, número de casos ou de lentes, endereços, dias de atendimento em cada unidade, telefones, Instagram, durabilidade das lentes, tempo de tratamento, número de sessões, marcas, valores ou convênios. Centralize tudo em `src/app/core/data/site-content.ts` e `locations.ts`.

### Placeholders nunca aparecem na tela

Dados ainda não fornecidos ficam como `TODO` no código, mas o visitante nunca vê "TODO", "XXXXX" ou telefones falsos:

- campos sem dado são ocultados (`@if`) ou mostram um texto neutro ("Endereço em breve");
- no fim de cada tarefa, liste os TODOs pendentes.

## 7. Botões de WhatsApp (obrigatório, mesmo sem número)

Botões em:

- header;
- hero;
- fim das seções principais;
- cada card de caso ("Quero um resultado natural assim");
- cada unidade;
- contato;
- rodapé;
- botão flutuante.

Centralize em `src/app/core/data/locations.ts` e `site-content.ts`:

```ts
export const LOCATIONS = [
  { id: 'barra', name: 'Barra da Tijuca', whatsapp: '' /* TODO */, address: '' /* TODO */, hours: '' /* TODO */ },
  { id: 'nova-iguacu', name: 'Nova Iguaçu', whatsapp: '' /* TODO */, address: '' /* TODO */, hours: '' /* TODO */ },
] as const;

export const WHATSAPP = {
  defaultNumber: '', // TODO: número geral (se for um só para as duas unidades)
  messages: {
    default: 'Olá, Drª. Letícia! Vim pelo site e gostaria de agendar uma avaliação.',
    veneers: 'Olá, Drª. Letícia! Tenho interesse em lentes em resina e gostaria de agendar uma avaliação.',
    restoration: 'Olá, Drª. Letícia! Gostaria de saber mais sobre restauração estética.',
    lips: 'Olá, Drª. Letícia! Gostaria de saber mais sobre preenchimento labial.',
    location: 'Olá, Drª. Letícia! Gostaria de agendar uma avaliação na unidade {unidade}.',
  },
};
```

`core/contact/whatsapp.service.ts` gera os links:

- com número: `https://wa.me/<number>?text=<mensagem codificada>`;
- sem número: `https://wa.me/?text=<mensagem codificada>` + `console.warn` em desenvolvimento;
- usa o número da unidade quando existir, senão o `defaultNumber`.

Nenhum componente monta o link sozinho. Trocar um número = editar uma linha.

**Visual nítido e profissional**:

- ícone do WhatsApp em SVG inline (`fill="currentColor"`, `viewBox` correto, tamanho inteiro em px), nunca PNG/JPG;
- sem `filter: blur`, sem `box-shadow` difusa demais, sem `scale` fracionado permanente, posições em px inteiros;
- botão flutuante circular de 56×56 (mobile) / 60×60 (desktop), sombra sutil e nítida, `bottom: calc(20px + env(safe-area-inset-bottom))`, aparece depois do hero e não cobre CTAs;
- hover com leve elevação e, no desktop, um rótulo que desliza ("Agendar avaliação");
- sem pulsação agressiva.

Teste em DPR 2 e 3.

Se houver números diferentes por unidade, o botão flutuante abre um mini-seletor ("Barra da Tijuca" / "Nova Iguaçu") antes de ir ao WhatsApp, acessível por teclado.

`<a target="_blank" rel="noopener">`, `aria-label` claro, área de toque ≥ 44×44px e `data-cta="whatsapp-<local>"`.

## 8. SEO (obrigatório)

- `<html lang="pt-BR">`, um único `<h1>` (no hero) com os termos principais (ex.: visual "Excelência e naturalidade em lentes de resina." com o `<h1>` "Lentes em resina na Barra da Tijuca e em Nova Iguaçu — Drª. Letícia Oliveira"), hierarquia de headings correta e HTML semântico.
- `SeoService`: title com até ~60 caracteres, meta description com 140–160, canonical, robots, theme-color.
  - Title sugerido: `Lentes em Resina na Barra e Nova Iguaçu | Drª. Letícia Oliveira`.
  - Description sugerida: "Lentes em resina estratificada, restauração estética e preenchimento labial com a Drª. Letícia Oliveira (CRO-RJ 48900), na Barra da Tijuca e em Nova Iguaçu. Agende sua avaliação."
- Open Graph e Twitter Card com `og-image.jpg` (1200×630).
- JSON-LD no SSR:
  - um `Dentist` por unidade (Barra da Tijuca e Nova Iguaçu), com endereço, telefone, horário e geo somente com dados reais, ligados a uma `Organization` principal;
  - `Person` (Drª. Letícia Oliveira, `jobTitle: "Cirurgiã-Dentista"`, `knowsAbout`: lentes em resina, dentística estética, restauração estética, preenchimento labial; `sameAs`: Instagram);
  - `MedicalProcedure` para cada tratamento;
  - `FAQPage` e `WebSite`.
  - Campos sem dado real ficam fora do schema. Sem `AggregateRating`/`Review`.
- SEO local nas duas unidades: NAP de cada uma idêntico no site, no schema e em cada Google Business Profile; mapa com carregamento lazy e "Como chegar" por unidade.
- Palavras-chave naturais: "lentes em resina Barra da Tijuca", "lentes em resina Nova Iguaçu", "lente de resina", "faceta de resina", "resina estratificada", "restauração estética", "preenchimento labial Barra da Tijuca", "preenchimento labial Nova Iguaçu", "dentista estética Barra da Tijuca", "dentista Nova Iguaçu". Sem repetição forçada.
- `robots.txt`, `sitemap.xml` e favicons.
- Enquanto não houver domínio definitivo e dados reais:
  - `<meta name="robots" content="noindex, nofollow">` controlado por uma flag em `site-content.ts` (`SITE.launched = false`);
  - `robots.txt` e sitemap sem domínio de exemplo (use a URL real de produção ou deixe o sitemap fora até o lançamento);
  - ao lançar: `launched = true`.
- Core Web Vitals: LCP < 2,5s, CLS < 0,1, INP < 200ms. Lighthouse ≥ 95 em todas as categorias (mobile).

## 9. Acessibilidade e LGPD

WCAG 2.2 AA:

- contraste ≥ 4.5:1 (atenção com nude, marfim e dourado em texto);
- foco visível e navegação completa por teclado;
- link "Pular para o conteúdo".

Menu mobile acessível (`aria-expanded`, trap de foco, fechar com Esc).

Seletor de unidade, carrosséis, `before-after-reveal` e FAQ acessíveis por teclado e leitor de tela. O logo do header tem `aria-label` ("Drª. Letícia Oliveira, início").

Formulário (opcional, além do WhatsApp):

- nome, telefone, unidade, tratamento de interesse, melhor período e consentimento LGPD;
- sem upload de fotos do sorriso nem histórico clínico;
- envio desacoplado num `ContactService` com TODO para o endpoint e mensagem de sucesso/erro clara.

Política de privacidade (página ou modal) com texto-base TODO.

## 10. Definição de pronto

Uma tarefa só está pronta quando:

- [ ] `npm run build` termina sem erros nem warnings novos;
- [ ] o HTML pré-renderizado contém todo o texto, as metatags e o JSON-LD;
- [ ] não há acesso a `window`/`document` no servidor;
- [ ] as animações (incluindo `appLayerReveal`) são rápidas e fluidas, são destruídas corretamente e respeitam `prefers-reduced-motion`;
- [ ] a hero cabe inteira na tela do celular, sem nada atrás da barra do navegador;
- [ ] o `before-after-reveal` funciona com mouse, toque, teclado e leitor de tela e só exibe casos com `consentConfirmed: true`;
- [ ] todos os botões de WhatsApp usam o serviço (com e sem número, por unidade e por tratamento) e estão nítidos;
- [ ] o favicon é o símbolo da logo;
- [ ] nenhum "TODO" ou dado falso aparece na tela, e o noindex está ativo até o lançamento;
- [ ] o layout foi verificado em todas as larguras da seção 5;
- [ ] nada de `src/clone` foi parar no bundle;
- [ ] o texto respeita a seção 6 (CFO): CRO visível, sem "especialista" sem registro, sem marcas, sem preço, sem promessa, sem medalha/ranking;
- [ ] a lista de TODOs pendentes foi informada ao usuário.

## 11. Atualização — redesign premium (vale sobre as seções anteriores)

Aprovado pelo usuário (branch `feat/redesign-premium`):

- **Paleta "Berry Couture"** substitui a paleta da seção 5: bordô-berry `#3E0B26`, pérola `#FBF8F6`, rosa vibrante `#D9577E` (destaque, usado pouco), blush `#F5D9DF`, tinta `#111012`. Tokens em `src/styles/_tokens.scss`; guia em `docs/logo/guia-da-marca.md`.
- **Sem eyebrows**: nenhum texto pequeno em caixa-alta acima dos títulos das seções; o título abre a seção. Informação útil (ex.: o CRO) vai para depois do título.
- **Ritmo de animação** pode ser mais chamativo que o da seção 4 (entradas de 0.5–0.9s, `expo.out`), desde que continue rápido e fluido e nada importante espere mais de ~0.3s.
- **Regra de ouro**: nenhuma seção pode depender da animação para ter conteúdo — tudo aparece com JS desativado, com `prefers-reduced-motion` e num print de página inteira.
- Intro com a logo só no desktop, uma vez por sessão (CSS no `index.html`); no celular o hero aparece direto.
- Transições entre seções claras e escuras são degradês CSS (`data-seam`), não fundos fixos animados.
- Seções abaixo do hero, rodapé, botão flutuante e cursor hidratam no tempo ocioso (`@defer (hydrate on idle)`).
