import { CalendarCheck, Megaphone, Search } from "lucide-react";

const leads = [
  {
    icon: Megaphone,
    source: "Meta Ads",
    interest: "Apartamento, 2 quartos",
    tags: ["Até R$ 450 mil", "Vai financiar", "Em 3 meses"],
  },
  {
    icon: Search,
    source: "Google Ads",
    interest: "Casa em condomínio",
    tags: ["Até R$ 1,2 milhão", "Tem imóvel para vender"],
  },
];

/** Painel ilustrativo: como os leads chegam ao corretor, já com as respostas do filtro. */
export function HeroPanel() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-emerald-500/20 via-transparent to-gold/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface/80 text-left shadow-2xl shadow-black/50 backdrop-blur"
      >
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
          <span className="text-sm font-medium text-white">Seus leads</span>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
            2 novos
          </span>
        </div>
        <div className="space-y-3 p-5">
          {leads.map((l) => (
            <div
              key={l.source}
              className="rounded-xl border border-white/[0.06] bg-background/60 p-4"
            >
              <p className="flex items-center gap-2 text-xs text-muted">
                <l.icon className="size-4 text-emerald-400" /> Veio do{" "}
                {l.source}
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-white">
                {l.interest}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {l.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <div className="flex items-center gap-4 rounded-xl border border-gold/25 bg-gold/[0.06] p-4">
            <CalendarCheck className="size-6 shrink-0 text-gold" />
            <div>
              <p className="text-sm font-medium text-white">Visita marcada</p>
              <p className="mt-0.5 text-xs text-muted">Sábado, às 10h</p>
            </div>
          </div>
        </div>
      </div>
      <p className="relative mt-3 text-center text-xs text-muted">
        Exemplo ilustrativo de leads com filtro
      </p>
    </div>
  );
}
