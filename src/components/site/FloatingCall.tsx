import { PhoneCall } from "lucide-react";
import { useEffect, useState } from "react";

import { useT } from "@/lib/i18n/context";
import { CONTACTS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/** Side-mounted phone shortcut that rings gently and vibrates while the page scrolls. */
export function FloatingCall() {
  const { t } = useT();
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    let stopTimer = 0;
    const onScroll = () => {
      setScrolling(true);
      window.clearTimeout(stopTimer);
      stopTimer = window.setTimeout(() => setScrolling(false), 220);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(stopTimer);
    };
  }, []);

  return (
    <a
      href={CONTACTS.phoneHref}
      aria-label={t("Позвонить")}
      className="group fixed right-0 top-[45%] z-40 -translate-y-1/2 rounded-l-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <span className="relative grid size-13 place-items-center rounded-l-full bg-gradient-primary text-primary-foreground shadow-elegant md:size-14">
        {scrolling && <span className="animate-ping-soft absolute inset-2 rounded-full bg-primary/60" aria-hidden />}
        <PhoneCall
          className={cn("relative size-5 md:size-6", scrolling ? "animate-call-vibrate" : "animate-call-ring")}
          aria-hidden
        />
      </span>
      <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-sm bg-steel px-3 py-2 text-xs font-semibold text-steel-foreground opacity-0 shadow-card transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
        {t("Позвонить")} · {CONTACTS.phone}
      </span>
    </a>
  );
}
