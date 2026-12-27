import { faqs } from "@/content/faq";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";

export function FAQ() {
  return (
    <Section id="faq" labelledBy="faq-title">
      <SectionHeading
        index="08"
        id="faq-title"
        eyebrow="Dúvidas frequentes"
        title="O que corretores perguntam antes de começar"
      />
      <Reveal className="mx-auto max-w-3xl">
        <Accordion items={faqs} />
      </Reveal>
    </Section>
  );
}
