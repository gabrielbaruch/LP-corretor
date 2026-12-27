import { Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";

const benefits = [
  "Análise de como seus leads chegam hoje",
  "Sugestão de quais imóveis anunciar primeiro",
  "Recomendação de canal e verba inicial",
  "Sem compromisso de contratação",
];

export function ContactCTA() {
  return (
    <Section
      id="contato"
      labelledBy="contato-title"
      className="relative overflow-hidden bg-surface/30"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="relative grid items-start gap-12 rounded-3xl border border-gold/20 bg-background/70 p-6 backdrop-blur sm:p-10 lg:grid-cols-2 lg:p-14">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="font-display text-gold/60">07</span>
            <span aria-hidden="true" className="h-px w-8 bg-gold/40" />
            Diagnóstico gratuito
          </p>
          <h2
            id="contato-title"
            className="font-serif text-4xl font-medium leading-[1.1] text-white sm:text-[3.4rem]"
          >
            Vamos encontrar seus próximos compradores?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Preencha o formulário e envie pelo WhatsApp. Já chego na conversa
            sabendo o que você vende e onde, para irmos direto ao ponto.
          </p>
          <ul className="mt-8 space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex gap-3 text-white/90">
                <Check
                  className="mt-0.5 size-5 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
