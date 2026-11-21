import { Link } from "@tanstack/react-router";
import { useT } from "@/lib/i18n/context";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { t } = useT();
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={t("Sanyuz — на главную")}>
      <span className="grid size-9 place-items-center rounded-sm bg-gradient-primary font-display text-lg font-bold text-primary-foreground shadow-elegant">
        S
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-lg font-bold tracking-tight ${tone === "light" ? "text-steel-foreground" : "text-foreground"}`}
        >
          SANYUZ
        </span>
        <span
          className={`eyebrow block text-[0.6rem] ${tone === "light" ? "text-steel-muted" : "text-muted-foreground"}`}
        >
          SANY · Uzbekistan
        </span>
      </span>
    </Link>
  );
}
