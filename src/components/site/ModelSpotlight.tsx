import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { CATEGORIES, MACHINES, SPOTLIGHT_MODELS, whatsappLink, type Machine, type MachineKind } from "@/lib/site-data";
import { MachineIcon } from "./MachineIcon";
import { useT } from "@/lib/i18n/context";

const MODELS = SPOTLIGHT_MODELS.map((m) => MACHINES.find((x) => x.model === m)).filter(
  (m): m is Machine => Boolean(m),
);
const MAX_POWER = Math.max(...MODELS.map((m) => parseFloat(m.power)));

const WEIGHT_LABEL: Partial<Record<MachineKind, string>> = {
  "dump-trucks": "Грузоподъёмность",
  loaders: "Грузоподъёмность",
  cranes: "Грузоподъёмность",
};
const BUCKET_LABEL: Partial<Record<MachineKind, string>> = {
  excavators: "Ковш",
  loaders: "Ковш",
  "dump-trucks": "Кузов",
  cranes: "Стрела",
};

/** Interactive tabs with specs of popular SANY models. */
export function ModelSpotlight() {
  const { t } = useT();
  const [sel, setSel] = useState(0);
  const m = MODELS[sel]!;
  const cat = CATEGORIES.find((c) => c.slug === m.category);
  const power = parseFloat(m.power);

  const specs = [
    { label: t(WEIGHT_LABEL[m.category] ?? "Масса"), value: t(m.weight) },
    { label: t("Двигатель"), value: m.engine },
    { label: t(BUCKET_LABEL[m.category] ?? "Параметр"), value: t(m.bucket).replace(/^(стрела|strela|boom)\s*/i, "") },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-[17rem_1fr]">
      <div
        role="tablist"
        aria-label={t("Популярные модели")}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
      >
        {MODELS.map((x, i) => {
          const active = i === sel;
          return (
            <button
              key={x.model}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSel(i)}
              className={`group flex shrink-0 items-center gap-3 rounded-md border px-4 py-3 text-left transition-all ${active ? "border-primary bg-card shadow-card" : "border-border bg-transparent hover:border-primary/50 hover:bg-card"}`}
            >
              <MachineIcon
                kind={x.category}
                className={`h-9 w-9 shrink-0 transition-colors ${active ? "text-primary" : "text-muted-foreground group-hover:text-primary"}`}
              />
              <span>
                <span className="block font-display text-sm font-bold">{x.model}</span>
                <span className="block text-xs text-muted-foreground">
                  {t(CATEGORIES.find((c) => c.slug === x.category)?.name ?? "")}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="relative overflow-hidden rounded-lg bg-steel p-6 text-steel-foreground md:p-10">
        <div className="blueprint absolute inset-0 opacity-25" aria-hidden />
        <p
          key={`bg-${m.model}`}
          className="animate-rise pointer-events-none absolute -right-2 top-0 select-none font-display text-[5.5rem] font-bold leading-none text-outline [--stroke:var(--steel-border)] md:text-[10rem]"
          aria-hidden
        >
          {m.model}
        </p>

        <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div key={m.model} className="animate-rise">
            <p className="eyebrow text-primary-glow">{t(cat?.name ?? "")}</p>
            <h3 className="mt-2 text-4xl font-bold md:text-5xl">{m.model}</h3>
            <p className="mt-2 text-steel-muted">{t(m.note)}</p>
          </div>
          <MachineIcon
            key={`icon-${m.model}`}
            kind={m.category}
            className="animate-drive-in h-36 w-36 justify-self-center text-primary-glow md:h-52 md:w-52"
          />
        </div>

        <dl className="relative mt-8 grid gap-px overflow-hidden rounded-md bg-steel-border sm:grid-cols-3">
          {specs.map((s) => (
            <div key={s.label} className="bg-steel/95 p-4">
              <dt className="eyebrow text-[0.65rem] text-steel-muted">{t(s.label)}</dt>
              <dd className="mt-1 font-display text-lg font-semibold">{t(s.value)}</dd>
            </div>
          ))}
        </dl>

        <div className="relative mt-6">
          <div className="flex items-baseline justify-between">
            <span className="eyebrow text-[0.65rem] text-steel-muted">{t("Мощность")}</span>
            <span className="font-display text-lg font-semibold">{t(m.power)}</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-steel-border">
            <div
              className="h-full rounded-full bg-gradient-primary transition-[width] duration-700 ease-out"
              style={{ width: `${(power / MAX_POWER) * 100}%` }}
            />
          </div>
        </div>

        <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="hero" size="xl">
            <a
              href={whatsappLink(t("Здравствуйте! Интересует цена и наличие SANY {model}.", { model: m.model }))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle /> {t("Узнать цену {model}", { model: m.model })}
            </a>
          </Button>
          <Button asChild variant="steel" size="xl">
            <Link to="/machines" hash={m.category}>
              {t("Все модели")} <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
