import { Megaphone, Search, Filter, Repeat, Clapperboard, ChartLine, type LucideIcon } from "lucide-react";

export type Service = { icon: LucideIcon; title: string; description: string; points: string[] };

/** Os dois canais principais, exibidos em destaque. */
export const channels: Service[] = [
  {
    icon: Megaphone,
    title: "Meta Ads",
    description:
      "No Instagram e no Facebook, seu imóvel aparece para quem tem perfil de comprador e ainda não começou a procurar. É onde foto, vídeo e localização despertam o interesse.",
    points: ["Anúncios que abrem conversa no WhatsApp", "Formulários com perguntas de qualificação", "Campanhas por imóvel, bairro ou empreendimento"],
  },
  {
    icon: Search,
    title: "Google Ads",
    description:
      "Na pesquisa, você aparece para quem já digitou o que quer, como “apartamento 3 quartos à venda” no bairro em que você atua. É a intenção de compra declarada.",
    points: ["Palavras-chave por tipo de imóvel e região", "Bloqueio de buscas sem interesse em compra", "Anúncios para captar proprietários que querem vender"],
  },
];

export const services: Service[] = [
  { icon: Filter, title: "Filtro de leads", description: "Faixa de valor, prazo e forma de pagamento perguntados antes do primeiro contato.", points: [] },
  { icon: Clapperboard, title: "Direção dos criativos", description: "Orientação sobre o que fotografar, filmar e dizer sobre cada imóvel no anúncio.", points: [] },
  { icon: Repeat, title: "Remarketing", description: "Quem viu o imóvel e não chamou volta a ver você enquanto ainda está decidindo.", points: [] },
  { icon: ChartLine, title: "Relatório por imóvel", description: "Quanto foi investido, quantos leads chegaram e quais anúncios geraram visitas.", points: [] },
];
