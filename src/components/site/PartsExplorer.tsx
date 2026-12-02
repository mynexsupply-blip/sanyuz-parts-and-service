import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useRef, useState } from "react";

import excavatorAsset from "@/assets/excavator-explorer.png.asset.json";
import { Button } from "@/components/ui/button";

import { PART_HOTSPOTS, partsForHotspot, whatsappLink } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/context";

const W = 640;
const H = 360;

/** Image-based explorer: hover, keyboard focus and touch share one selection handler. */
export function PartsExplorer() {
  const { t } = useT();
  const [activeId, setActiveId] = useState(PART_HOTSPOTS[0]?.id ?? "");
  const selectedId = useRef(activeId);
  const selectNode = (id: string) => {
    if (selectedId.current === id) return;
    selectedId.current = id;
    setActiveId(id);
    window.__lovableEvents?.track?.("project.excavator_node_selected", { node_id: id });
  };
  const index = Math.max(
    0,
    PART_HOTSPOTS.findIndex((h) => h.id === activeId),
  );
  const spot = PART_HOTSPOTS[index];
  const parts = partsForHotspot(activeId).slice(0, 4);

  return (
    <div className="grid overflow-hidden rounded-lg bg-steel text-steel-foreground shadow-elegant lg:grid-cols-[1.5fr_1fr]">
      {/* Image, selected-node outline and close-up */}
      <div className="overflow-hidden border-b border-steel-border lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-3 px-5 py-5 font-mono text-[0.65rem] uppercase text-steel-muted md:px-7">
          <span>{t("Схема узлов · гусеничный экскаватор")}</span>
          <span className="shrink-0">{String(index + 1).padStart(2, "0")} / {String(PART_HOTSPOTS.length).padStart(2, "0")}</span>
        </div>
        <div className="relative isolate aspect-[16/9] w-full">
          <img src={excavatorAsset.url} alt={t("Гусеничный экскаватор SANY")} width={1672} height={940} className="absolute inset-0 size-full object-contain" />
          {spot && (
            <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 size-full text-primary-glow" aria-hidden="true">
              <ellipse key={spot.id} cx={spot.x} cy={spot.y} rx={spot.id === "undercarriage" ? 110 : 38} ry={spot.id === "undercarriage" ? 34 : 44} fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="5 5" className="explorer-outline" />
            </svg>
          )}
          {PART_HOTSPOTS.map((h, i) => {
            const on = h.id === activeId;
            return (
              <Button
                key={h.id}
                variant="ghost"
                size="icon"
                type="button"
                onMouseEnter={() => selectNode(h.id)}
                onFocus={() => selectNode(h.id)}
                onClick={() => selectNode(h.id)}
                aria-pressed={on}
                aria-label={t(h.label)}
                aria-controls="excavator-parts-panel"
                className="absolute z-10 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full p-0 hover:bg-transparent md:size-11"
                style={{ left: `${(h.x / W) * 100}%`, top: `${(h.y / H) * 100}%` }}
              >
                {!on && <span className="animate-ping-soft absolute inset-2 rounded-full bg-primary/60" aria-hidden />}
                <span className={cn(
                  "relative grid size-7 place-items-center rounded-full border-2 font-mono text-[0.65rem] font-bold transition-all duration-300 md:size-9 md:text-xs",
                  on ? "scale-110 border-primary-foreground bg-primary text-primary-foreground shadow-elegant" : "border-primary bg-steel text-primary-glow",
                )}>{String(i + 1).padStart(2, "0")}</span>
              </Button>
            );
          })}
        </div>
        {spot && (
          <div className="flex items-center gap-4 border-t border-steel-border px-5 py-4 md:px-7">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-sm border border-primary/50 md:size-24" aria-hidden="true">
              <img src={excavatorAsset.url} alt="" className="absolute max-w-none transition-[left,top] duration-500 motion-reduce:transition-none" style={{ width: "400%", left: `${50 - (spot.x / W) * 400}%`, top: `${50 - (spot.y / H) * 225}%` }} />
              <span className="absolute inset-0 blueprint opacity-20" />
            </div>
            <div className="min-w-0">
              <p className="eyebrow text-primary-glow">{t("Узел")} {String(index + 1).padStart(2, "0")}</p>
              <p key={spot.id} className="animate-rise mt-2 text-sm font-semibold md:text-base">{t(spot.label)}</p>
            </div>
            <ArrowRight className="ml-auto hidden size-5 shrink-0 text-primary-glow lg:block" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Panel */}
      {spot && (
        <div id="excavator-parts-panel" key={spot.id} className="flex flex-col p-6 md:p-8">
          <p className="eyebrow text-primary-glow">{t("Узел")} {String(index + 1).padStart(2, "0")}</p>
          <h3 className="animate-rise mt-2 text-2xl font-bold md:text-3xl">{t(spot.label)}</h3>
          <p className="animate-rise mt-3 text-sm text-steel-muted">{t(spot.text)}</p>

          <ul className="mt-6 divide-y divide-steel-border border-y border-steel-border">
            {parts.map((p, i) => (
              <li
                key={p.sku}
                className="animate-rise flex items-center justify-between gap-3 py-3"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{t(p.name)}</p>
                  <p className="font-mono text-xs text-steel-muted">{p.sku}</p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 font-mono text-[0.65rem] uppercase",
                    p.inStock ? "bg-primary/20 text-primary-glow" : "bg-steel-border text-steel-muted",
                  )}
                >
                  {p.inStock ? t("В наличии") : t("Под заказ")}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 font-mono text-[0.65rem] text-steel-muted">{t("Позиции показаны для примера")}</p>

          <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row lg:flex-col xl:flex-row">
            <Link
              to="/parts"
              search={{ system: spot.systems[0] }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-glow"
            >
              {t("Все запчасти узла")} <ArrowRight className="size-4" />
            </Link>
            <a
              href={whatsappLink(t("Здравствуйте! Нужны запчасти: {node}. Модель/серийный номер: ", { node: t(spot.label) }))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-steel-border px-4 py-3 text-sm font-semibold transition-colors hover:border-primary-glow"
            >
              <MessageCircle className="size-4" /> {t("Спросить менеджера")}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
