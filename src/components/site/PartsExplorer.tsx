import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useState } from "react";

import { PART_HOTSPOTS, partsForHotspot, whatsappLink } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/context";

const W = 640;
const H = 360;

/** Blueprint of an excavator with clickable nodes that open matching parts. */
export function PartsExplorer() {
  const { t } = useT();
  const [activeId, setActiveId] = useState(PART_HOTSPOTS[0]?.id ?? "");
  const index = Math.max(
    0,
    PART_HOTSPOTS.findIndex((h) => h.id === activeId),
  );
  const spot = PART_HOTSPOTS[index];
  const parts = partsForHotspot(activeId).slice(0, 4);
  const part = (id: string) =>
    cn("transition-[stroke,fill-opacity] duration-500", activeId === id ? "text-primary-glow" : "text-steel-foreground/55");

  return (
    <div className="grid overflow-hidden rounded-lg bg-steel text-steel-foreground shadow-elegant lg:grid-cols-[1.5fr_1fr]">
      {/* Drawing */}
      <div className="relative overflow-hidden border-b border-steel-border lg:border-b-0 lg:border-r">
        <div className="blueprint absolute inset-0 opacity-40" aria-hidden />
        <div
          className="animate-scan pointer-events-none absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-primary/10 to-transparent [animation-duration:5s]"
          aria-hidden
        />
        <div className="relative flex items-center justify-between px-5 pt-5 font-mono text-[0.65rem] uppercase tracking-widest text-steel-muted md:px-7">
          <span>{t("Схема узлов · гусеничный экскаватор")}</span>
          <span className="hidden sm:inline">
            {String(index + 1).padStart(2, "0")} / {String(PART_HOTSPOTS.length).padStart(2, "0")}
          </span>
        </div>

        <div className="relative mx-auto aspect-[16/9] w-full max-w-3xl px-2 pb-4">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="size-full"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
            aria-hidden
          >
            {/* ground */}
            <path d="M20 322H620" className="text-steel-border" strokeDasharray="6 8" />
            {/* undercarriage */}
            <g className={part("undercarriage")} fill="currentColor" fillOpacity={activeId === "undercarriage" ? 0.18 : 0.05}>
              <rect x={88} y={262} width={290} height={54} rx={27} />
              {[125, 180, 235, 290, 342].map((cx) => (
                <circle key={cx} cx={cx} cy={289} r={cx === 125 || cx === 342 ? 19 : 12} />
              ))}
            </g>
            <rect x={160} y={242} width={150} height={20} className="text-steel-foreground/55" />
            {/* house + engine */}
            <g className={part("engine")} fill="currentColor" fillOpacity={activeId === "engine" ? 0.18 : 0.05}>
              <path d="M84 242V206q0-14 14-14h14V182h140v60z" />
              {[124, 140, 156, 172, 188, 204].map((x) => (
                <path key={x} d={`M${x} 198v34`} />
              ))}
              <path d="M222 182v-20h8v20" />
            </g>
            {/* cab */}
            <g className={part("electrics")} fill="currentColor" fillOpacity={activeId === "electrics" ? 0.18 : 0.05}>
              <path d="M252 242V108h48l24 46v88z" />
              <path d="M262 120h32l18 34h-50z" />
            </g>
            {/* boom + hydraulics */}
            <g className={part("hydraulics")}>
              <path d="M312 214l12-26 118-116 28 16-122 126z" fill="currentColor" fillOpacity={0.05} />
              <path d="M300 236l92-100" strokeWidth={9} />
              <path d="M300 236l92-100" strokeWidth={3} className="text-steel" />
              <path d="M388 118l46-66" strokeWidth={7} />
            </g>
            {/* arm + seals */}
            <g className={part("seals")}>
              <path d="M428 42l26-6 102 206-22 12z" fill="currentColor" fillOpacity={0.05} />
              <path d="M488 120l52 112" strokeWidth={7} />
              <circle cx={456} cy={80} r={7} />
              <circle cx={545} cy={246} r={7} />
            </g>
            {/* bucket */}
            <g className={part("tools")} fill="currentColor" fillOpacity={activeId === "tools" ? 0.18 : 0.05}>
              <path d="M534 240l50 8q10 44-24 66l-46-10q18-28 20-64z" />
              <path d="M516 304l-8 10 14-2M532 308l-6 11 14-3M548 311l-4 11 13-4" />
            </g>
          </svg>

          {PART_HOTSPOTS.map((h, i) => {
            const on = h.id === activeId;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => {
                  if (on) return;
                  setActiveId(h.id);
                  window.__lovableEvents?.track?.("project.excavator_node_selected", { node_id: h.id });
                }}
                aria-pressed={on}
                aria-label={t(h.label)}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${(h.x / W) * 100}%`, top: `${(h.y / H) * 100}%` }}
              >
                {!on && <span className="animate-ping-soft absolute inset-0 rounded-full bg-primary/60" aria-hidden />}
                <span
                  className={cn(
                    "relative grid size-7 place-items-center rounded-full border-2 font-mono text-[0.65rem] font-bold transition-all duration-300 md:size-9 md:text-xs",
                    on
                      ? "scale-110 border-primary-foreground bg-primary-glow text-primary-foreground shadow-elegant"
                      : "border-primary bg-steel text-primary-glow hover:bg-primary hover:text-primary-foreground",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel */}
      {spot && (
        <div key={spot.id} className="flex flex-col p-6 md:p-8">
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
