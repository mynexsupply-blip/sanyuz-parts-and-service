import { Asterisk } from "lucide-react";

import { SLOGANS } from "@/lib/site-data";
import { useT } from "@/lib/i18n/context";

/** Two rows of oversized slogans drifting in opposite directions. */
export function KineticBand() {
  const { t } = useT();
  const row = (outlineOdd: boolean, hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-6 pr-6 md:gap-10 md:pr-10" aria-hidden={hidden || undefined}>
      {SLOGANS.map((s, i) => (
        <li key={s} className="flex items-center gap-6 md:gap-10">
          <span
            className={`whitespace-nowrap font-display text-4xl font-bold uppercase md:text-7xl ${(i % 2 === 1) === outlineOdd ? "text-outline [--stroke:var(--foreground)]" : "text-foreground"}`}
          >
            {t(s)}
          </span>
          <Asterisk className="size-8 shrink-0 text-primary md:size-12" aria-hidden />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={t("Наши преимущества")} className="space-y-3 overflow-hidden py-10 md:space-y-5 md:py-16">
      <div className="flex w-max animate-marquee">
        {row(true, false)}
        {row(true, true)}
      </div>
      <div className="flex w-max animate-marquee-reverse" aria-hidden>
        {row(false, true)}
        {row(false, true)}
      </div>
    </section>
  );
}
