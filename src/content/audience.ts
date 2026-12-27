import { KeyRound, Building2, Gem, Users, type LucideIcon } from "lucide-react";

export type Audience = { icon: LucideIcon; title: string; challenge: string; solution: string };

export const audiences: Audience[] = [
  {
    icon: KeyRound,
    title: "Corretor autônomo",
    challenge: "Faz tudo sozinho e não pode perder tempo com contato sem perfil.",
    solution: "Campanhas enxutas na sua região, com perguntas que filtram o interessado antes da conversa.",
  },
  {
    icon: Building2,
    title: "Lançamentos e imóveis na planta",
    challenge: "Vende o mesmo empreendimento que dezenas de outros corretores.",
    solution: "Anúncios com ângulo próprio e contatos que chegam só para você, do pré-lançamento às últimas unidades.",
  },
  {
    icon: Gem,
    title: "Alto padrão",
    challenge: "Tem um público pequeno, exigente e que demora mais para decidir.",
    solution: "Comunicação à altura do imóvel e remarketing para seguir presente durante toda a decisão.",
  },
  {
    icon: Users,
    title: "Equipes e imobiliárias",
    challenge: "Precisam abastecer vários corretores e saber de onde vem cada venda.",
    solution: "Campanhas separadas por imóvel ou região, com a origem de cada lead identificada.",
  },
];
