"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const fields = [
  { id: "vendas", label: "Vendas que quero por mês", min: 1, max: 10, step: 1 },
  { id: "visitas", label: "Visitas que faço para fechar uma venda", min: 1, max: 30, step: 1 },
  { id: "leads", label: "Leads que preciso para marcar uma visita", min: 1, max: 30, step: 1 },
  { id: "cpl", label: "Custo por lead", min: 5, max: 200, step: 5, money: true },
] as const;

type Id = (typeof fields)[number]["id"];

const number = new Intl.NumberFormat("pt-BR");
const brl = (n: number) => `R$ ${number.format(n)}`;

/** Conta de trás para frente: da meta de vendas até a verba. Usa só os números informados pelo visitante. */
export function Calculator() {
  const [v, setV] = useState<Record<Id, number>>({ vendas: 1, visitas: 8, leads: 8, cpl: 25 });

  const visits = v.vendas * v.visitas;
  const leads = visits * v.leads;
  const budget = leads * v.cpl;
  const plural = (n: number, one: string, many: string) => `${number.format(n)} ${n === 1 ? one : many}`;

  const message = [
    "Olá! Sou corretor(a) de imóveis e fiz a conta no seu site:",
    `Meta: ${plural(v.vendas, "venda", "vendas")} por mês`,
    `Visitas: ${number.format(visits)}`,
    `Leads: ${number.format(leads)}`,
    `Verba estimada: ${brl(budget)}`,
    "Gostaria de saber se isso é realista para a minha região.",
  ].join("\n");

  return (
    <Section id="calculadora" labelledBy="calculadora-title" className="bg-surface/30">
      <SectionHeading
        index="04"
        id="calculadora-title"
        eyebrow="Calculadora"
        title="Quantos leads faltam para a sua próxima venda?"
        description="Comece pela meta e faça a conta de trás para frente. Os valores abaixo são só um ponto de partida: troque pelos seus."
      />
      <div className="grid overflow-hidden rounded-3xl border border-gold/20 bg-background/70 lg:grid-cols-[1.15fr_1fr]">
        <div className="space-y-8 p-6 sm:p-10">
          {fields.map((f) => (
            <div key={f.id}>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor={`calc-${f.id}`} className="text-white/90">
                  {f.label}
                </label>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-display text-lg font-semibold tabular-nums text-gold"
                >
                  {"money" in f ? brl(v[f.id]) : v[f.id]}
                </span>
              </div>
              <input
                id={`calc-${f.id}`}
                type="range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={v[f.id]}
                aria-valuetext={"money" in f ? brl(v[f.id]) : undefined}
                onChange={(e) => setV({ ...v, [f.id]: Number(e.target.value) })}
                className="mt-2 h-8 w-full cursor-pointer accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center border-t border-gold/20 bg-gradient-to-br from-[#0d2a1f] via-surface to-[#1a170c] p-6 sm:p-10 lg:border-l lg:border-t-0">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-white/85">
              Para {plural(v.vendas, "venda", "vendas")} por mês, você precisa de
            </p>
            <p className="mt-2 font-serif text-6xl font-medium text-white sm:text-7xl">
              {plural(leads, "lead", "leads")}
            </p>
            <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-muted">Visitas no mês</dt>
                <dd className="font-semibold tabular-nums text-white">{number.format(visits)}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-muted">Verba em anúncios</dt>
                <dd className="font-semibold tabular-nums text-white">{brl(budget)}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-muted">Verba por venda</dt>
                <dd className="font-semibold tabular-nums text-white">{brl(budget / v.vendas)}</dd>
              </div>
            </dl>
          </div>
          <Button href={whatsappLink(message)} trackAs="calculadora" className="mt-8">
            Conferir com o Gabriel
            <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Simulação com os números que você informou, sem a taxa de gestão.
            Não é promessa de resultado.
          </p>
        </div>
      </div>
    </Section>
  );
}
