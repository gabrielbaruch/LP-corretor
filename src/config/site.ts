/**
 * Configuração central do site. Edite aqui nome, contatos e redes sociais.
 * Valores sensíveis ao ambiente vêm de variáveis NEXT_PUBLIC_* (ver .env.example).
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const siteConfig = {
  name: "Gabriel Baruch",
  brand: "Gabriel Baruch | Tráfego para Corretores",
  role: "Gestor de Tráfego Pago",
  title: "Tráfego pago para corretores de imóveis | Meta Ads e Google Ads",
  description:
    "Gestão de Meta Ads e Google Ads para corretores de imóveis que querem receber mais leads qualificados direto no WhatsApp. Solicite um diagnóstico gratuito.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || "http://localhost:3000").replace(/\/$/, ""),
  locale: "pt_BR",
  region: "Atendimento online em todo o Brasil",
  /** Deixe vazio ("") para ocultar o e-mail do site. */
  email: "" as string,
  whatsapp: {
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5514991455548",
    defaultMessage:
      "Olá! Sou corretor(a) de imóveis, vim pelo site e gostaria de conversar sobre tráfego pago.",
  },
  /** Deixe vazio ("") para ocultar o ícone da rede social. */
  social: {
    instagram: "https://www.instagram.com/ogabrielbaruch/" as string,
    linkedin: "" as string,
  },
  analytics: {
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },
  nav: [
    { label: "Como funciona", href: "#canais" },
    { label: "Para quem é", href: "#publico" },
    { label: "Calculadora", href: "#calculadora" },
    { label: "Sobre", href: "#sobre" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;
