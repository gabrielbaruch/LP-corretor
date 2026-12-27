import { Check } from "lucide-react";
import { channels, services } from "@/content/services";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";

export function Services() {
  return (
    <Section id="canais" labelledBy="canais-title" className="bg-surface/30">
      <SectionHeading
        index="02"
        id="canais-title"
        eyebrow="Como funciona"
        title="Dois canais, dois momentos do comprador"
        description="Um desperta o interesse, o outro encontra quem já está procurando. Usamos o que fizer sentido para o seu imóvel e a sua verba."
      />
      <ul className="grid gap-5 lg:grid-cols-2">
        {channels.map((c, i) => (
          <Reveal as="li" key={c.title} delay={i * 80}>
            <Card className="sm:!p-9">
              <IconBadge icon={c.icon} />
              <h3 className="mt-5 font-serif text-4xl font-medium text-white">
                {c.title}
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-muted">
                {c.description}
              </p>
              <ul className="mt-6 space-y-3 text-white/85">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check
                      className="mt-0.5 size-5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </ul>
      <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 80}>
            <s.icon
              className="size-6 text-gold"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-lg font-semibold text-white">
              {s.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{s.description}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
