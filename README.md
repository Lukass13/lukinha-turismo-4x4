# Lukinha Turismo 4x4 — site oficial

Site de transfers e passeios 4x4 em Jericoacoara. React 19 + TypeScript + Tailwind CSS 4 + Vite, com
**pré-renderização estática** (cada página sai em HTML completo, com title, meta tags e dados estruturados).

## Comandos

```bash
npm install        # instala dependências
npm run dev        # desenvolvimento em http://localhost:5173
npm run build      # typecheck + build + pré-renderização (pasta dist/)
npm run preview    # serve o build em http://localhost:4173
```

## ⚙️ Antes de publicar — o que preencher

| O quê | Onde |
|---|---|
| Número do WhatsApp — **já configurado: +55 88 99605-4823** | `whatsappNumber` em `src/config/site.ts` (único lugar a alterar; opcionalmente `VITE_WHATSAPP_NUMBER`) |
| Domínio do site | `VITE_SITE_URL` (canonical, sitemap, Open Graph) |
| Google Tag Manager | `VITE_GTM_ID` (ex.: `GTM-ABC1234`) |
| Instagram, e-mail, endereço, CNPJ | `src/config/site.ts` (campos vazios não aparecem) |
| Fotos reais da empresa | `src/data/images.ts` + arquivos em `public/images/` |
| Depoimentos reais | `TESTIMONIALS` em `src/data/content.ts` (a seção só aparece quando houver itens) |
| Textos, tempos de viagem e roteiros | `src/data/services.ts` — tempos são estimativas, revise |
| Política de privacidade | `src/pages/Privacy.tsx` — modelo base, revise com o jurídico |

> Enquanto o número do WhatsApp estiver vazio, os botões abrem o WhatsApp com a mensagem pronta, mas **sem destinatário**.

Nenhum preço, telefone, depoimento ou condição comercial foi inventado.

## Páginas

- `/` — início (banner, transfers, passeios, sobre/frota, como funciona, galeria, orçamento, FAQ)
- `/transfers` e `/transfers/<slug>` — 7 transfers
- `/passeios` e `/passeios/<slug>` — 5 passeios
- `/politica-de-privacidade`, `404`

Para adicionar um serviço, basta incluir um item em `src/data/services.ts`: página, card, menu, formulário,
sitemap e dados estruturados são gerados automaticamente.

## WhatsApp e conversões (GTM / GA4 / Google Ads)

Todos os botões usam `src/components/WhatsAppLink.tsx`, com mensagem pré-preenchida por serviço.
Eventos enviados ao `dataLayer` **somente em interações reais**:

| Evento | Quando | Parâmetros |
|---|---|---|
| `whatsapp_click` | clique em qualquer botão de WhatsApp | `wa_location`, `service_name`, `service_category`, `page_path` |
| `generate_lead` | envio do formulário de orçamento | `form_name`, `service_name`, `service_category`, `people`, `page_path` |
| `virtual_page_view` | navegação interna entre páginas | `page_title`, `page_location`, `page_path` |
| `consent_update` | escolha no banner de cookies | `consent` |

No GTM: crie **Variáveis da camada de dados** para os parâmetros, **Acionadores de evento personalizado**
(`whatsapp_click`, `generate_lead`) e use-os nas tags de evento GA4 e de conversão do Google Ads.
O **Consent Mode v2** já vem configurado (padrão negado até o visitante aceitar — LGPD).
O banner de cookies só aparece quando `VITE_GTM_ID` está definido.

## Publicação na Vercel via GitHub

1. Crie um repositório no GitHub e envie esta pasta (`git init`, `git add .`, `git commit`, `git push`).
2. Na Vercel: **Add New → Project → Import** o repositório. O `vercel.json` já define build e saída (`dist`).
3. Em **Settings → Environment Variables**, cadastre `VITE_WHATSAPP_NUMBER`, `VITE_SITE_URL` e `VITE_GTM_ID`.
4. Faça o deploy e conecte o domínio. Depois envie `https://SEU-DOMINIO/sitemap.xml` no Google Search Console.

## Estrutura

```
src/
  config/site.ts        ← configuração central (WhatsApp, GTM, contatos)
  data/                 ← serviços, textos, FAQ, imagens
  components/           ← Header, Footer, cards, formulário, WhatsApp...
  pages/                ← Home, listagens, detalhe do serviço, privacidade, 404
  lib/                  ← whatsapp, analytics (dataLayer), seo (meta + JSON-LD), imagens
  entry-server.tsx      ← renderização para a pré-renderização
scripts/prerender.mjs   ← gera HTML de cada rota + sitemap.xml + robots.txt + 404.html
```
