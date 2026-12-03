import { useEffect, useState } from "react";

import { PARTS, isOfficeOpen } from "@/lib/site-data";
import { useT } from "@/lib/i18n/context";

const IN_STOCK = PARTS.filter((p) => p.inStock);

/** Glass card in the hero: office open/closed now and a rotating in-stock part. */
export function StockCard() {
  const { t } = useT();
  const [open, setOpen] = useState<boolean | null>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    setOpen(isOfficeOpen(new Date()));
    const id = setInterval(() => setI((v) => (v + 1) % IN_STOCK.length), 2800);
    return () => clearInterval(id);
  }, []);

  const part = IN_STOCK[i]!;

  return (
    <div className="animate-float w-80 rounded-lg border border-steel-foreground/15 bg-steel/70 p-5 shadow-elegant backdrop-blur-md">
      <div className="flex items-center justify-between gap-3">
        <span className="eyebrow text-[0.65rem] text-steel-muted">{t("Склад · Ташкент")}</span>
        {open !== null && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${open ? "bg-success/20 text-success" : "bg-steel-foreground/10 text-steel-muted"}`}
          >
            <span className={`size-1.5 rounded-full ${open ? "bg-success" : "bg-steel-muted"}`} aria-hidden />
            {open ? t("Открыто до 18:00") : t("Пишите в WhatsApp")}
          </span>
        )}
      </div>
      <p className="mt-4 font-display text-4xl font-bold">4 500+</p>
      <p className="text-sm text-steel-muted">{t("оригинальных позиций в наличии")}</p>
      <div className="mt-4 rounded-md border border-steel-border bg-steel-foreground/5 p-3" aria-live="polite">
        <p className="eyebrow flex items-center gap-1.5 text-[0.6rem] text-success">
          <span className="size-1.5 rounded-full bg-success" aria-hidden /> {t("В наличии")}
        </p>
        <div key={part.sku} className="animate-rise">
          <p className="mt-1.5 text-sm font-semibold leading-snug">{t(part.name)}</p>
          <p className="mt-0.5 font-mono text-xs text-steel-muted">
            {part.sku} · {part.models?.slice(0, 2).join(", ") ?? part.applicability}
          </p>
        </div>
      </div>
    </div>
  );
}
