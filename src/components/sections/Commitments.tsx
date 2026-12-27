import { Marquee } from "@/components/ui/Marquee";

const items = [
  "Lançamentos",
  "Imóveis prontos",
  "Alto padrão",
  "Captação de proprietários",
  "Terrenos e casas",
  "Meta Ads",
  "Google Ads",
  "Leads só seus",
  "Mais visitas marcadas",
];

export function Commitments() {
  return (
    <section aria-label="O que anunciamos" className="border-y border-gold/15 bg-[#0b0c0b] py-6">
      <Marquee duration={45}>
        {items.map((item) => (
          <span key={item} className="flex items-center">
            <span className="whitespace-nowrap px-8 font-serif text-2xl italic text-white/80 sm:text-3xl">{item}</span>
            <span aria-hidden="true" className="text-gold">
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
