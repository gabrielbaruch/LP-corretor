import { problems } from "@/content/problems";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Problems() {
  return (
    <Section id="problema" labelledBy="problema-title">
      <div className="grid gap-x-16 lg:grid-cols-[1fr_1.15fr]">
        <SectionHeading
          index="01"
          id="problema-title"
          eyebrow="O problema"
          title="Vender você sabe. Falta gente nova para atender"
          align="left"
        />
        <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {problems.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="py-7">
              <h3 className="font-display text-xl font-semibold text-white">
                {p.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{p.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
