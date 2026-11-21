import { Link } from "@tanstack/react-router";

import { CATEGORIES } from "@/lib/site-data";
import { MachineIcon } from "./MachineIcon";
import { useT } from "@/lib/i18n/context";

/** Endless strip of machine types in SANY red. */
export function MachineMarquee() {
  const { t } = useT();
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {CATEGORIES.map((c) => (
        <li key={c.slug}>
          <Link
            to="/machines"
            hash={c.slug}
            tabIndex={hidden ? -1 : undefined}
            className="group flex items-center gap-3 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-wide"
          >
            <MachineIcon kind={c.slug} className="h-9 w-9 shrink-0 group-hover:animate-idle" />
            {t(c.name)}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      className="relative overflow-hidden border-y border-primary bg-gradient-primary py-4 text-primary-foreground"
      aria-label={t("Типы техники SANY")}
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
