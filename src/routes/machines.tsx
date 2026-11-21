import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, GitCompareArrows, MessageCircle, Plus, Search, X } from "lucide-react";
import { useMemo, useState } from "react";

import fleetImg from "@/assets/machines-fleet.jpg";
import { CompareDialog } from "@/components/site/CompareDialog";
import { CtaBand } from "@/components/site/CtaBand";
import { MachineIcon } from "@/components/site/MachineIcon";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import {
  CATEGORIES,
  HAMMERS,
  MAX_COMPARE,
  POWER_CLASSES,
  filterMachines,
  toggleCompare,
  whatsappLink,
  type MachineKind,
  type PowerClassId,
} from "@/lib/site-data";
import { useT } from "@/lib/i18n/context";

export const Route = createFileRoute("/machines")({
  head: () => ({
    meta: [
      { title: "Техника SANY — экскаваторы, самосвалы, краны | Sanyuz" },
      {
        name: "description",
        content: "Каталог техники SANY в Узбекистане: экскаваторы, самосвалы, погрузчики, автокраны, грейдеры и катки.",
      },
      { property: "og:title", content: "Каталог техники SANY | Sanyuz" },
      {
        property: "og:description",
        content: "Модели SANY, которые мы продаём и обслуживаем в Узбекистане.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MachinesPage,
});

const chip =
  "group flex shrink-0 items-center gap-2 rounded-sm border px-3 py-1.5 text-sm font-semibold transition-colors";
const chipIdle = "border-input bg-card hover:border-primary hover:text-primary";
const chipActive = "border-primary bg-primary text-primary-foreground";

function MachinesPage() {
  const { t, plural } = useT();
  const [kind, setKind] = useState<MachineKind | "all">("all");
  const [power, setPower] = useState<PowerClassId>("all");
  const [query, setQuery] = useState("");
  const [compare, setCompare] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const found = useMemo(() => filterMachines({ kind, power, query }), [kind, power, query]);
  const narrowed = power !== "all" || query.trim() !== "";
  const filtered = narrowed || kind !== "all";

  const groups = CATEGORIES.map((c) => ({
    ...c,
    items: found.filter((m) => m.category === c.slug),
  })).filter((g) => (kind === "all" ? !narrowed || g.items.length > 0 : g.slug === kind));

  const reset = () => {
    setKind("all");
    setPower("all");
    setQuery("");
  };

  const pickKind = (k: MachineKind | "all") => {
    setKind(k);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <PageHero
        eyebrow={t("Каталог техники")}
        title={t("Техника SANY для строительства, дорог и карьеров")}
        lead={t("Модели, которые мы продаём и обслуживаем в Узбекистане. Цены и сроки поставки — по запросу.")}
        image={fleetImg}
      />

      <div className="sticky top-16 z-40 border-b border-border bg-background/95 backdrop-blur" aria-label={t("Подбор техники")}>
        <div className="container-site flex gap-2 overflow-x-auto py-3" role="group" aria-label={t("Тип техники")}>
          <button type="button" onClick={() => pickKind("all")} className={`${chip} ${kind === "all" ? chipActive : chipIdle}`}>
            {t("Все типы")}
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={kind === c.slug}
              onClick={() => pickKind(kind === c.slug ? "all" : c.slug)}
              className={`${chip} ${kind === c.slug ? chipActive : chipIdle}`}
            >
              <MachineIcon
                kind={c.slug}
                className={`size-6 group-hover:animate-idle ${kind === c.slug ? "" : "text-primary"}`}
              />
              {t(c.name)}
            </button>
          ))}
          <a href={`#${HAMMERS.slug}`} className={`${chip} ${chipIdle}`}>
            <MachineIcon kind="hammers" className="size-6 text-primary group-hover:animate-idle" />
            {t("Гидромолоты")}
          </a>
        </div>
      </div>

      <div id="catalog" className="container-site scroll-mt-32 pt-10 md:pt-14">
        <div className="relative overflow-hidden rounded-lg bg-steel p-5 text-steel-foreground md:p-6">
          <div className="blueprint absolute inset-0 opacity-20" aria-hidden />
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="lg:w-56">
              <p className="eyebrow text-primary-glow">{t("Подбор техники")}</p>
              <p className="mt-1 font-display text-lg font-bold">
                {t("Найдено:")} <span className="text-primary-glow">{found.length}</span>
              </p>
            </div>
            <label className="relative flex-1">
              <span className="sr-only">{t("Модель, двигатель или задача")}</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-steel-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Модель, двигатель или задача — SY215C, Cummins, карьер")}
                className="h-11 w-full rounded-md border border-steel-border bg-steel pl-9 pr-3 text-sm text-steel-foreground outline-none placeholder:text-steel-muted focus:border-primary-glow"
              />
            </label>
            <div className="flex gap-1.5 overflow-x-auto" role="group" aria-label={t("Мощность")}>
              {POWER_CLASSES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={power === p.id}
                  onClick={() => setPower(p.id)}
                  className={`shrink-0 rounded-sm border px-3 py-2 font-mono text-xs font-medium transition-colors ${power === p.id ? "border-primary bg-primary text-primary-foreground" : "border-steel-border text-steel-muted hover:border-primary-glow hover:text-steel-foreground"}`}
                >
                  {t(p.label)}
                </button>
              ))}
            </div>
            {filtered && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-glow"
              >
                <X className="size-4" /> {t("Сбросить")}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container-site space-y-16 py-12 md:py-16">
        {groups.length === 0 && (
          <div className="rounded-lg border-2 border-dashed border-input p-10 text-center">
            <p className="font-display text-xl font-bold">{t("Под такие условия моделей в каталоге нет")}</p>
            <p className="mt-2 text-muted-foreground">{t("Напишите задачу — подберём машину из полной линейки SANY.")}</p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild variant="hero" size="lg">
                <a href={whatsappLink(t("Здравствуйте! Подберите технику SANY: {q}.", { q: query || t("под мою задачу") }))} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> {t("Подобрать в WhatsApp")}
                </a>
              </Button>
              <Button variant="outline" size="lg" onClick={reset}>
                {t("Сбросить фильтры")}
              </Button>
            </div>
          </div>
        )}
        {groups.map((g) => (
          <section key={g.slug} id={g.slug} className="scroll-mt-32">
            <div className="flex items-center gap-4 border-b-2 border-foreground pb-4">
              <span className="grid size-16 shrink-0 place-items-center rounded-md bg-steel text-primary-glow md:size-20">
                <MachineIcon kind={g.slug} className="size-12 md:size-14" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-bold md:text-3xl">{t(g.name)}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{t(g.summary)}</p>
              </div>
              <span className="hidden shrink-0 rounded-sm bg-accent px-2.5 py-1 font-mono text-xs font-medium text-accent-foreground sm:block">
                {plural(g.count)}
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((m) => (
                <article
                  key={m.model}
                  id={`model-${m.model}`}
                  className="group scroll-mt-36 relative flex flex-col overflow-hidden rounded-lg border border-border bg-card p-5 shadow-card transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-primary"
                >
                  <MachineIcon
                    kind={g.slug}
                    className="pointer-events-none absolute -bottom-4 -right-4 size-32 text-primary opacity-[0.07] transition-transform duration-500 group-hover:-translate-x-3 group-hover:opacity-15"
                  />
                  <div className="relative flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold">SANY {m.model}</h3>
                    <span className="rounded-sm bg-accent px-2 py-1 font-mono text-xs font-medium text-accent-foreground">
                      {t(m.weight)}
                    </span>
                  </div>
                  <p className="relative mt-1 text-sm text-muted-foreground">{t(m.note)}</p>
                  <dl className="relative mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-sm">
                    <div>
                      <dt className="eyebrow text-[0.65rem] text-muted-foreground">{t("Двигатель")}</dt>
                      <dd className="mt-0.5 font-medium">{m.engine}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[0.65rem] text-muted-foreground">{t("Мощность")}</dt>
                      <dd className="mt-0.5 font-medium">{t(m.power)}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="eyebrow text-[0.65rem] text-muted-foreground">{t("Ковш / рабочий орган")}</dt>
                      <dd className="mt-0.5 font-medium">{t(m.bucket)}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    aria-pressed={compare.includes(m.model)}
                    disabled={!compare.includes(m.model) && compare.length >= MAX_COMPARE}
                    onClick={() => setCompare((l) => toggleCompare(l, m.model))}
                    className={`relative mt-4 inline-flex items-center gap-2 self-start rounded-sm text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${compare.includes(m.model) ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
                  >
                    <span
                      className={`grid size-5 place-items-center rounded-sm border ${compare.includes(m.model) ? "border-primary bg-primary text-primary-foreground" : "border-input"}`}
                    >
                      {compare.includes(m.model) ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
                    </span>
                    {compare.includes(m.model) ? t("В сравнении") : t("Сравнить")}
                  </button>
                  <div className="relative mt-auto flex gap-2 pt-5">
                    <Button asChild variant="default" className="flex-1">
                      <a
                        href={whatsappLink(t("Здравствуйте! Интересует цена на SANY {model}.", { model: m.model }))}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Узнать цену")}
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to="/parts" search={{ q: m.model }}>
                        {t("Запчасти")} <ArrowRight />
                      </Link>
                    </Button>
                  </div>
                </article>
              ))}
              {!narrowed && (
              <a
                href={whatsappLink(t("Здравствуйте! Подберите, пожалуйста: {kind} SANY.", { kind: t(g.name).toLowerCase() }))}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal group flex min-h-48 flex-col justify-between rounded-lg border-2 border-dashed border-input p-5 transition-colors hover:border-primary hover:bg-accent"
              >
                <MachineIcon kind={g.slug} className="size-14 text-muted-foreground transition-colors group-hover:animate-idle group-hover:text-primary" />
                <span>
                  <span className="block font-display text-lg font-bold">
                    {g.items.length ? t("Другие модели") : t("Модели по запросу")}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {t("Всего в линейке — {n}. Подберём под вашу задачу.", { n: plural(g.count) })}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    <MessageCircle className="size-4" /> {t("Подобрать модель")}
                  </span>
                </span>
              </a>
              )}
            </div>
          </section>
        ))}

        <section id={HAMMERS.slug} className="scroll-mt-32">
          <div className="relative overflow-hidden rounded-lg bg-steel p-6 text-steel-foreground md:p-10">
            <div className="blueprint absolute inset-0 opacity-30" aria-hidden />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
              <span className="grid size-24 shrink-0 place-items-center rounded-md bg-gradient-primary text-primary-foreground shadow-elegant">
                <MachineIcon kind="hammers" className="size-16" />
              </span>
              <div className="flex-1">
                <p className="eyebrow text-primary-glow">{t("Навесное оборудование")}</p>
                <h2 className="mt-2 text-2xl font-bold md:text-3xl">{t(HAMMERS.name)}</h2>
                <p className="mt-2 max-w-xl text-steel-muted">{t(HAMMERS.summary)}</p>
              </div>
              <Button asChild variant="hero" size="xl">
                <a
                  href={whatsappLink(t("Здравствуйте! Интересуют гидромолоты / адаптеры SANY."))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("Узнать наличие")}
                </a>
              </Button>
            </div>
          </div>
        </section>
      </div>

      <CtaBand />

      {compare.length > 0 && (
        <div className="fixed bottom-4 left-4 right-20 z-50 md:left-1/2 md:right-auto md:-translate-x-1/2">
          <div className="animate-rise flex items-center gap-3 rounded-lg border border-steel-border bg-steel p-2 pl-4 text-steel-foreground shadow-elegant">
            <GitCompareArrows className="hidden size-5 shrink-0 text-primary-glow sm:block" />
            <ul className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto">
              {compare.map((m) => (
                <li key={m}>
                  <button
                    type="button"
                    onClick={() => setCompare((l) => toggleCompare(l, m))}
                    aria-label={t("Убрать {model} из сравнения", { model: m })}
                    className="inline-flex items-center gap-1 rounded-sm bg-steel-border px-2 py-1 font-mono text-xs"
                  >
                    {m} <X className="size-3" />
                  </button>
                </li>
              ))}
              {Array.from({ length: MAX_COMPARE - compare.length }).map((_, i) => (
                <li key={i} className="hidden rounded-sm border border-dashed border-steel-border px-3 py-1 font-mono text-xs text-steel-muted sm:block">
                  {t("+ модель")}
                </li>
              ))}
            </ul>
            <Button variant="hero" size="sm" disabled={compare.length < 2} onClick={() => setCompareOpen(true)}>
              {t("Сравнить")} {compare.length}/{MAX_COMPARE}
            </Button>
          </div>
        </div>
      )}
      <CompareDialog
        models={compare}
        open={compareOpen}
        onOpenChange={setCompareOpen}
        onRemove={(m) => setCompare((l) => l.filter((x) => x !== m))}
      />
    </>
  );
}
