# Lançamento e manutenção

## Onde trocar cada dado

| O quê | Arquivo |
|---|---|
| Números de WhatsApp (geral e por unidade) | `src/app/core/data/locations.ts`: `defaultNumber` e `whatsapp` de cada unidade (formato `5521999999999`) |
| Mensagens pré-preenchidas do WhatsApp | `src/app/core/data/locations.ts`: `WHATSAPP.messages` |
| Endereços, dias e horários das unidades | `src/app/core/data/locations.ts`: `address`, `postalCode`, `hours`, `mapsUrl`, `geo` |
| Especialidade, formação, cursos, Instagram, domínio, clínica (EPAO) | `src/app/core/data/site-content.ts` |
| Casos de antes e depois | `src/app/core/data/cases.ts` + `source-images/casos-aguardando-autorizacao/LEIA-ME.md` |
| Depoimentos | `src/app/core/data/testimonials.ts` |
| Respostas do FAQ | `src/app/core/data/faq.ts` |
| Rótulos da seção "Camada por camada" | `src/app/sections/layers/layers.component.ts`: `steps` |
| Endpoint do formulário | `src/app/core/contact/contact.service.ts`: `endpoint` (vazio = conclui pelo WhatsApp) |
| Política de privacidade | `src/app/pages/privacy/privacy.page.ts` |

Se as unidades tiverem números diferentes, o botão flutuante e o CTA do contato passam a abrir um mini-seletor de unidade automaticamente.

## Checklist de lançamento

1. Preencha os dados reais acima (nada de dados de exemplo).
2. Em `src/app/core/data/site-content.ts`:
   - `url: 'https://www.seudominio.com.br'` (sem barra no fim);
   - `launched: true` (remove o `noindex`).
3. Em `public/robots.txt`, acrescente: `Sitemap: https://www.seudominio.com.br/sitemap.xml`
4. Crie `public/sitemap.xml`:

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url><loc>https://www.seudominio.com.br/</loc></url>
   </urlset>
   ```

5. `npm run build` e publique a pasta `dist/dra.leticia-oliveiras/browser/`.
6. Valide o JSON-LD no [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results) e o site no PageSpeed Insights.
7. Cadastre o domínio no Google Search Console e envie o sitemap.

## Hospedagem

O build é **estático** (`outputMode: "static"`): HTML pré-renderizado, com todo o texto, as metatags e o JSON-LD. Funciona em qualquer hospedagem estática (Netlify, Vercel, Cloudflare Pages, Hostinger, S3). Configure:

- página de fallback (rotas desconhecidas): `index.csr.html`;
- cache longo para `*.js`, `*.css`, `/fonts/*`, `/img/*` (os nomes de JS/CSS têm hash) e `no-cache` para `*.html`;
- compressão Brotli/Gzip e HTTP/2 ou HTTP/3.

## Ferramentas usadas na preparação (não fazem parte do app)

As imagens WebP responsivas, os favicons, o og-image e a logo foram gerados com scripts Node (sharp e opentype.js) fora do projeto. Para trocar uma foto, gere as larguras 480/800/1200/1600 com o mesmo nome (`<nome>-<largura>.webp` + `<nome>.webp` em 1200) em `public/img/`.
