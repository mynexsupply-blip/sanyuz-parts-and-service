import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PackageCheck, PackageX, Search } from "lucide-react";
import { useMemo } from "react";

import partsImg from "@/assets/spare-parts.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { usePartsCatalog } from "@/hooks/use-parts-catalog";
import { PART_SYSTEMS, PARTS_PAGE_LIMIT, searchParts, whatsappLink } from "@/lib/site-data";
import { useT } from "@/lib/i18n/context";

type PartsSearch = { q?: string | undefined; system?: string | undefined };

export const Route = createFileRoute("/parts")({
  validateSearch: (s: Record<string, unknown>): PartsSearch => {
    const q = s["q"];
    const system = s["system"];
    // A link sent to a client often carries a bare numeric article: /parts?q=60101257.
    const query = typeof q === "number" ? String(q) : typeof q === "string" ? q : "";
    return {
      q: query ? query.slice(0, 60) : undefined,
      system:
        typeof system === "string" && (PART_SYSTEMS as readonly string[]).includes(system)
          ? system
          : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Оригинальные запчасти SANY в Ташкенте | Sanyuz" },
      {
        name: "description",
        content: "Поиск запчастей SANY по артикулу, названию и модели. Фильтры, гидравлика, ходовая, уплотнения — со склада в Ташкенте.",
      },
      { property: "og:title", content: "Запчасти SANY со склада в Ташкенте | Sanyuz" },
      {
        property: "og:description",
        content: "4 500+ позиций на складе. Подбор по артикулу или серийному номеру за 15 минут.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PartsPage,
});

function PartsPage() {
  const { t } = useT();
  const { q = "", system = "Все" } = Route.useSearch();
  const navigate = useNavigate({ from: "/parts" });
  const catalog = usePartsCatalog();
  const results = useMemo(() => searchParts(q, system, catalog.parts), [q, system, catalog.parts]);
  const shown = results.slice(0, PARTS_PAGE_LIMIT);

  const update = (next: PartsSearch) =>
    navigate({ search: (prev) => ({ ...prev, ...next }), replace: true, resetScroll: false });

  return (
    <>
      <PageHero
        eyebrow={t("Запчасти SANY")}
        title={t("Оригинальные запчасти со склада в Ташкенте")}
        lead={t("Ищите по артикулу, названию или модели техники. Нет нужной позиции в списке — пришлите запрос, проверим весь каталог.")}
        image={partsImg}
      />

      <section className="container-site py-12 md:py-16">
        <div className="rounded-lg border border-border bg-card p-4 shadow-card md:p-6">
          <label htmlFor="parts-search" className="text-sm font-semibold">
            {t("Поиск по артикулу, детали или модели")}
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-md border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring">
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <input
              id="parts-search"
              type="search"
              value={q}
              onChange={(e) => update({ q: e.target.value || undefined })}
              placeholder={t("Например: 60101257, фильтр, SY215C")}
              className="h-12 w-full bg-transparent font-mono text-sm outline-none placeholder:text-muted-foreground"
              maxLength={60}
            />
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="group" aria-label={t("Система")}>
            {PART_SYSTEMS.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={system === s}
                onClick={() => update({ system: s === "Все" ? undefined : s })}
                className={`shrink-0 rounded-sm border px-3 py-1.5 text-sm font-semibold transition-colors ${
                  system === s
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-card hover:border-primary"
                }`}
              >
                {t(s)}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-8 font-mono text-xs text-muted-foreground" aria-live="polite">
          {results.length > PARTS_PAGE_LIMIT
            ? t("Показано {shown} из {n} — уточните запрос", { shown: PARTS_PAGE_LIMIT, n: results.length })
            : t("Найдено позиций: {n}", { n: results.length })}
        </p>
        {!catalog.isReal && (
          <p className="mt-1 font-mono text-xs text-muted-foreground">{t("Позиции показаны для примера")}</p>
        )}

        {results.length > 0 ? (
          <ul className="mt-3 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
            {shown.map((p) => (
              <li key={p.sku} className="flex flex-col gap-4 p-4 md:flex-row md:items-center md:gap-6 md:p-5">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs text-primary">{p.sku}</p>
                  <h3 className="mt-1 font-display text-base font-semibold">{t(p.name)}</h3>
                  {p.nameEn && <p className="text-xs text-muted-foreground">{p.nameEn}</p>}
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t(p.system)} · {p.applicability ?? p.models?.map((m) => `SANY ${m}`).join(", ")}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-4 md:justify-end">
                  {p.inStock ? (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-success">
                      <PackageCheck className="size-4" /> {t("В наличии")}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                      <PackageX className="size-4" /> {t("Под заказ")}
                    </span>
                  )}
                  <Button asChild size="sm">
                    <a
                      href={whatsappLink(t("Здравствуйте! Интересует запчасть {name}, артикул {sku}. Подскажите цену и срок поставки.", { sku: p.sku, name: t(p.name) }))}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("Запросить цену")}
                    </a>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-3 rounded-lg border border-dashed border-input bg-card p-8 text-center">
            <h3 className="font-display text-lg font-semibold">{t("Ничего не нашли в быстром поиске")}</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              {t("В нашем каталоге более 4 500 позиций. Отправьте артикул или серийный номер — менеджер подберёт деталь.")}
            </p>
            <Button asChild variant="hero" className="mt-5">
              <a
                href={whatsappLink(t("Здравствуйте! Ищу запчасть: {q}", { q: q || "—" }))}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("Отправить запрос")}
              </a>
            </Button>
          </div>
        )}

        <p className="mt-6 text-xs text-muted-foreground">
          {t("Цену, сроки и наличие уточняйте у менеджера.")}
        </p>
      </section>

      <CtaBand />
    </>
  );
}
