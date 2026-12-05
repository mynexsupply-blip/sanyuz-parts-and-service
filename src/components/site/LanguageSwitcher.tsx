import { Languages } from "lucide-react";

import { LANGS } from "@/lib/i18n/core";
import { useT } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

/** Compact native selector: works with keyboard, touch and without extra dialogs. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useT();
  const current = LANGS.find((item) => item.code === lang);

  return (
    <div className={cn("flex items-center gap-1.5", className)} title={current?.name}>
      <Languages className="size-4 shrink-0 text-muted-foreground" aria-hidden />
      <select
        value={lang}
        onChange={(event) => setLang(event.target.value as (typeof LANGS)[number]["code"])}
        aria-label={t("Язык сайта")}
        className="h-9 cursor-pointer rounded-md border border-input bg-card px-2 font-mono text-xs font-semibold text-foreground outline-none transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring"
      >
        {LANGS.map((item) => (
          <option key={item.code} value={item.code} aria-label={item.name}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}
