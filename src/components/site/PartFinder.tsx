import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { FINDER_DEMO, FINDER_RESULT_SKU, PARTS, whatsappLink } from "@/lib/site-data";
import { useT } from "@/lib/i18n/context";

const LAST = FINDER_DEMO.length - 1;
const RESULT = PARTS.find((p) => p.sku === FINDER_RESULT_SKU);

/** Animated walk-through: brand → model → serial → system → part. */
export function PartFinder() {
  const { t } = useT();
  // One extra tick holds the result on screen before the loop restarts.
  const [tick, setTick] = useState(0);
  const [auto, setAuto] = useState(true);
  const shown = Math.min(tick, LAST);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAuto(false);
      setTick(LAST);
      return;
    }
  }, []);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setTick((t) => (t + 1) % (FINDER_DEMO.length + 2)), 2000);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <div className="grid gap-8 md:grid-cols-2 md:items-center">
      <div>
        <ol className="space-y-2">
          {FINDER_DEMO.map((s, i) => {
            const done = i < shown;
            const cur = i === shown;
            return (
              <li key={s.step}>
                <button
                  type="button"
                  onClick={() => {
                    setAuto(false);
                    setTick(i);
                  }}
                  aria-current={cur ? "step" : undefined}
                  className={`relative flex w-full items-center gap-4 overflow-hidden rounded-md border px-4 py-3 text-left transition-colors ${cur ? "border-primary-glow bg-primary/15" : "border-steel-border bg-steel/60 hover:border-steel-muted"}`}
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full font-mono text-xs transition-colors ${done ? "bg-primary text-primary-foreground" : cur ? "bg-primary-glow text-primary-foreground" : "border border-steel-border text-steel-muted"}`}
                  >
                    {done ? <Check className="size-3.5" /> : i + 1}
                  </span>
                  <span className="font-display text-sm font-semibold">{t(s.step)}</span>
                  <span className="ml-auto truncate font-mono text-xs text-steel-muted">
                    {i <= shown ? t(s.value) : "—"}
                  </span>
                  {cur && auto && (
                    <span
                      key={tick}
                      className="animate-fill absolute bottom-0 left-0 h-0.5 w-full origin-left bg-primary-glow"
                      aria-hidden
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="hero" size="xl">
            <a
              href={whatsappLink(t("Здравствуйте! Помогите подобрать запчасть. Модель и серийный номер: "))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle /> {t("Подобрать мою деталь")}
            </a>
          </Button>
          <Button asChild variant="steel" size="xl">
            <Link to="/parts">
              {t("Каталог запчастей")} <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-steel-border bg-steel shadow-elegant">
        <div className="flex items-center gap-2 border-b border-steel-border px-4 py-3">
          <span className="size-2.5 rounded-full bg-primary" />
          <span className="size-2.5 rounded-full bg-steel-border" />
          <span className="size-2.5 rounded-full bg-steel-border" />
          <span className="ml-3 font-mono text-xs text-steel-muted">{t("sanyuz · подбор запчасти")}</span>
        </div>
        <div className="relative min-h-[21rem] p-5 font-mono text-sm">
          <div
            className="animate-scan pointer-events-none absolute inset-x-0 h-20 bg-linear-to-b from-transparent via-primary/10 to-transparent"
            aria-hidden
          />
          {FINDER_DEMO.slice(0, shown + 1).map((s) => (
            <p key={s.step} className="animate-rise flex gap-3 py-1">
              <span className="text-primary-glow">›</span>
              <span className="w-32 shrink-0 text-steel-muted">{t(s.step)}</span>
              <span className="truncate text-steel-foreground">{t(s.value)}</span>
            </p>
          ))}
          {shown < LAST && <span className="animate-blink ml-6 inline-block h-4 w-2 bg-primary-glow" aria-hidden />}
          {shown === LAST && RESULT && (
            <div className="animate-rise mt-5 rounded-md border border-primary-glow/40 bg-primary/10 p-4 font-sans">
              <p className="eyebrow text-[0.65rem] text-primary-glow">{t("Найдено · пример")}</p>
              <p className="mt-1 font-display text-lg font-bold">{t(RESULT.name)}</p>
              <p className="mt-1 font-mono text-xs text-steel-muted">
                {t("Артикул")} {RESULT.sku} · {RESULT.models?.join(", ") ?? RESULT.applicability}
              </p>
              <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-success">
                <span className="size-2 rounded-full bg-success" aria-hidden /> {t("В наличии на складе в Ташкенте")}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
