# Curadoria das imagens — redesign premium

Todas as imagens foram abertas e avaliadas visualmente. Os originais ficam em `source-images/` (fora do Git e do deploy); o site usa versões WebP otimizadas geradas a partir deles.

> `public/casos/` não existe mais: na etapa anterior os pares de antes e depois saíram de `public/` para não serem publicados (nem por URL direta) antes da autorização. Estão em `source-images/casos-aguardando-autorizacao/`.

## Inventário

| # | Arquivo (original) | O que mostra | Enquadramento | Qualidade / resolução | Melhor uso no site |
|---|---|---|---|---|---|
| 1 | `snapinsta-1795800447596.jpg` | Drª. Letícia **sorrindo**, olhando para o lado, blazer xadrez e blusa vinho, fundo bordô uniforme | 3/4 (meio corpo ao joelho) → recortável em **meio corpo** | Ótima — 2496×3328, luz de estúdio | **Hero** (recorte meio corpo, sobre a base escura) |
| 2 | `Retrato Profissional com Cabelo Balayage.png` | Drª. Letícia séria, blazer preto, gargantilha dourada. **PNG já recortado (fundo transparente)**, recorte limpo nos fios | Meio corpo, frontal | Boa — 1122×1402 (suficiente até ~700 px de largura em tela) | **CTA final**: recorte sobre a base escura com a frase gigante passando atrás dela (efeito de camadas) |
| 3 | `snapinsta-1795800653354.jpg` | Drª. Letícia sorrindo, sentada numa poltrona no consultório, luz natural, roupa vinho; balões dourados ao fundo | Corpo inteiro | Boa — 1440×1911 (luz de celular, levemente suave) | **A Drª. Letícia** (seção editorial calma) |
| 4 | `snapinsta-1795800535454.jpg` | Arte do Instagram: antes (topo), retrato frontal da Drª. sentada à mesa (meio, com o texto "a artista") e depois (base), com textos sobre as fotos | Faixa do meio: meio corpo frontal | Boa — 3278×4096; a faixa do meio recortada sem o texto rende ~2380×1580 | **Lentes em resina**: só o retrato do meio, recortado sem texto (o conceito "a artista" combina com a técnica artesanal). As faixas clínicas **não** são usadas |
| 5 | `snapinsta-1795800590742.jpg` | Drª. Letícia séria, blazer preto, ao lado de um homem de camisa escura | Meio corpo (dupla) | Ótima — 3276×4096 | Recorte só da Drª. (cabeça ao busto) para a **galeria editorial de Resultados** — *se o homem não puder aparecer, o recorte o exclui* |
| 6 | `snapinsta-1795800586634.jpg` | Drª. Letícia em pé e o mesmo homem sentado, fundo bege | Corpo inteiro (dupla) | Ótima — 2528×3160 | Reserva (recorte dela de corpo inteiro). Não usado por enquanto |
| 7 | `snapinsta-1795800492597.jpg` | Close de um sorriso finalizado, com a assinatura "Letícia Oliveira". **Olhos verdes — provavelmente uma paciente, não a Drª.** (que tem olhos castanhos nas outras fotos) | Close (detalhe) | Média — **754×942**, só serve até ~600 px de largura | **Camada por camada** (o sorriso que se forma em camadas) — **só com autorização** da paciente |
| 8 | `caso-01` (de `…685106`) | Antes/depois, arcada superior, pele negra | Detalhe (boca) | 1080×497 por imagem | Resultados (galeria horizontal) — **aguardando autorização** |
| 9 | `caso-02` (de `…724325`) | Antes/depois, sorriso feminino, lábios com batom | Detalhe (boca) | 1200×552 | Resultados — **aguardando autorização**; montagem com transição mesclada |
| 10 | `caso-03` (de `…749744`) | Antes/depois, sorriso masculino com barba ruiva | Detalhe (boca) | 1200×736 | Resultados — **aguardando autorização**; montagem com transição mesclada |
| 11 | `caso-04` (de `…790998`) | Antes/depois, sorriso masculino com barba grisalha, dentes muito desgastados → reconstruídos | Detalhe (boca) | 1200×690 | Resultados — **aguardando autorização**; montagem com transição mesclada |

## Proposta de imagem por seção

| Seção | Imagem proposta | Por quê | Sem autorização / sem foto |
|---|---|---|---|
| **Hero** (tela cheia, base escura) | #1 sorrindo, recorte meio corpo, full-bleed à direita com brilho radial atrás | O produto é o sorriso; é a foto mais forte e mais próxima. O fundo bordô da foto se funde com a base escura | — |
| **Manifesto** | Sem foto: tipografia gigante sozinha | Dá respiro entre duas seções com foto | — |
| **Lentes em resina** | #4 retrato frontal "a artista" (recorte sem texto) | Não repete o tipo do hero (frontal × lateral, séria × sorrindo); fala da artesania | — |
| **Camada por camada** | #7 close do sorriso formando-se em 3–4 camadas | É o único close de dentes em boa luz | **Sem autorização:** arte em camadas (símbolo da marca em grande escala, texturas e as 3 etapas em texto) — continua visível sem JS |
| **Resultados** | Galeria horizontal com os casos 01–04 | A estrela do site | **Sem autorização (situação atual):** composição editorial com a frase grande, o recorte #5 da Drª. de preto e um painel "o que avaliamos" — **sem fotos de pacientes** |
| **Marquee de tratamentos** | Sem foto: tipografia gigante | — | — |
| **Tratamentos** (lista interativa) | Lentes: #7 (detalhe) · Restauração: — · Preenchimento labial: — | Ao passar o mouse, a imagem troca com máscara | **Sem fotos de restauração e de lábios:** painéis de arte (camadas da marca em tons diferentes, com grão) até chegarem as fotos |
| **A Drª. Letícia** | #3 corpo inteiro no consultório | Seção editorial calma, como pedido | — |
| **Como funciona** | Sem foto: números grandes em outline | — | — |
| **Unidades** | Sem foto: nome do bairro em tipografia gigante + mapa estilizado em linhas finas na paleta | Nada de bloco cinza | Foto da fachada/recepção quando houver |
| **CTA final** (base escura) | #2 recorte, com "Seu sorriso" gigante passando atrás dela | Efeito de camadas (texto atrás e na frente) | — |

Não há repetição do mesmo tipo de foto em seções vizinhas: hero (lateral sorrindo) → manifesto (sem foto) → lentes (frontal) → camada (close/arte) → resultados (casos/editorial).

## Fotos para pedir à cliente

Por ordem de impacto:

1. **Close do sorriso da própria Drª.** — rosto do queixo à testa, sorriso aberto mostrando os dentes, luz suave frontal (janela ou softbox), fundo liso bordô ou preto, **mínimo 3000 px no lado maior**, sem filtro. Serve para o hero no celular, "Camada por camada" e o avatar.
2. **A Drª. atendendo** — 2 ou 3 fotos no consultório (escultura da resina, conversa com o paciente de costas ou sem rosto identificável, mãos com instrumentos fora da boca), luz natural, horizontal. Para a galeria de Resultados e "Como funciona".
3. **Detalhes de textura** — macro dos materiais (seringas de resina em cores, espátulas, a paleta de cores de resina), fundo escuro, sem sangue nem boca aberta com instrumentos. Para os painéis de Tratamentos.
4. **Fachada/recepção de cada unidade** (Barra da Tijuca e Nova Iguaçu), horizontal, luz do dia.
5. **Casos com autorização** em arquivos originais separados (antes e depois com a mesma luz, ângulo e enquadramento), incluindo **restauração estética** e **preenchimento labial**.
6. Confirmar quem é a pessoa do close `…492597` (olhos verdes) e se pode ser usada.
7. Confirmar se o homem das fotos `…586634` / `…590742` pode aparecer (se for sócio, a foto pode entrar na seção "A Drª." com o nome e a função dele).

## Aplicado no redesign (feat/redesign-premium)

| Seção | Imagem aplicada | Arquivo em `public/img/` |
|---|---|---|
| Hero | Drª. sorrindo, meio corpo, fundo bordô (máscara que se expande + zoom-out, parallax) | `dra-leticia-sorriso` |
| Manifesto | Sem foto (tipografia gigante) | — |
| Lentes em resina | Retrato frontal "a artista" (recortado da arte, sem texto) | `dra-leticia-artista` |
| Camada por camada | Arte em camadas (símbolo da marca, 4 estratos) — o close do sorriso entra quando houver autorização | — |
| Resultados | Composição editorial com a Drª. de blazer preto (recorte sem o homem) — os antes e depois entram com autorização | `dra-leticia-preto` |
| Tratamentos | Arte abstrata por tratamento (SVG na paleta) até chegarem fotos reais | — |
| A Drª. Letícia | Corpo inteiro no consultório | `dra-leticia-consultorio` |
| Unidades | Mapa estilizado em linhas finas + nome do bairro em tipografia grande (sem placeholder) | — |
| CTA final | Recorte com transparência + "Seu sorriso" gigante atrás | `dra-leticia-recorte` |
| og-image | Drª. sorrindo sobre bordô, logo clara e slogan | `public/og-image.jpg` |

Imagens que **não** foram usadas: o close `…492597` (provável paciente, sem autorização), as fotos com o homem (`…586634`, `…590742` — usado apenas um recorte só da Drª.), as faixas clínicas da arte `…535454` e os pares de antes e depois (aguardando autorização).
