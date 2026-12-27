# LP Corretor: tráfego pago para corretores de imóveis

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4. Página estática, otimizada para SEO, acessível e pronta para hospedagem gratuita.

## Rodar localmente
```bash
npm install
cp .env.example .env.local   # preencha o que quiser
npm run dev                  # http://localhost:3000
```

## Onde personalizar
| O quê | Arquivo |
|---|---|
| Nome, cargo, e-mail, região, redes sociais, mensagem padrão do WhatsApp | `src/config/site.ts` |
| Dores, canais, público, metodologia, FAQ, depoimentos | `src/content/*.ts` |
| Textos do hero, sobre e contato | `src/components/sections/*.tsx` |
| Cores e fontes | `src/app/globals.css` (`@theme`) e `src/app/layout.tsx` |
| Foto profissional | `public/gabriel-baruch.jpg` |
| Valores iniciais da calculadora | `src/components/sections/Calculator.tsx` |

## Variáveis de ambiente (todas opcionais)
| Variável | Uso |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número com DDI+DDD, só dígitos (ex.: `5511999999999`) |
| `NEXT_PUBLIC_SITE_URL` | URL pública do site, usada na prévia do link e no SEO |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 (`G-XXXX`) |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager (`GTM-XXXX`) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel (apenas números) |

Cada ferramenta só é carregada se o ID estiver preenchido. Se usar o GTM para gerenciar GA4 e Pixel, deixe os outros dois vazios para não duplicar eventos.

### Eventos de conversão
Todo clique em CTA de WhatsApp, botão flutuante e envio do formulário dispara:
- GA4 / GTM: `generate_lead` com `location` e `channel` (no GTM, via `dataLayer`)
- Meta Pixel: `Contact`

Marque `generate_lead` como conversão-chave no GA4.

## Publicar de graça (GitHub Pages)
1. No GitHub, abra **Settings → Pages** e, em **Source**, escolha **GitHub Actions** (só na primeira vez).
2. Em **Actions → Publicar LP**, clique em **Run workflow**.

O endereço é https://gabrielbaruch.github.io/LP-corretor/. Depois disso, cada alteração na `main` é publicada sozinha.
`npm run build` gera o site estático na pasta `out/`, sem servidor nem banco de dados.

## Estrutura
```
src/
  app/          layout (SEO, fontes, analytics), page, sitemap, robots, opengraph-image.png (prévia do link)
  components/
    ui/         Button, Card, Container, Section, SectionHeading, Reveal, Accordion, IconBadge, icons
    layout/     Header, Logo, Footer, WhatsAppFloat
    sections/   Hero, Problems, Services, Audience, Calculator, Methodology, About, ContactCTA, FAQ
    analytics/  Analytics (GA4, GTM, Meta Pixel)
  config/       site.ts
  content/      textos e listas
  lib/          whatsapp.ts, track.ts
```
O formulário não envia dados a servidor: ele monta a mensagem e abre o WhatsApp. Por isso não há custo nem armazenamento de dados pessoais.
