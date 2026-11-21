import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import fleetImg from "@/assets/machines-fleet.jpg";
import miningImg from "@/assets/industry-mining.jpg";
import serviceImg from "@/assets/service-workshop.jpg";
import partsImg from "@/assets/spare-parts.jpg";
import { SHOWCASE } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/context";

const IMAGES: Record<(typeof SHOWCASE)[number]["id"], string> = {
  machines: fleetImg,
  parts: partsImg,
  service: serviceImg,
  mining: miningImg,
};

const LINKS = {
  machines: "/machines",
  parts: "/parts",
  service: "/service",
  mining: "/machines",
} as const;

const DURATION = 7000;

/** Numbered expanding panels; auto-advances until the visitor takes over. */
export function Showcase() {
  const { t } = useT();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % SHOWCASE.length), DURATION);
    return () => window.clearTimeout(t);
  }, [active, paused]);

  return (
    <div
      className="flex flex-col gap-1.5 md:h-[34rem] md:flex-row"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
    >
      {SHOWCASE.map((s, i) => {
        const on = i === active;
        const num = String(i + 1).padStart(2, "0");
        return (
          <article
            key={s.id}
            className={cn(
              "group relative isolate overflow-hidden rounded-lg bg-steel text-steel-foreground transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]",
              on ? "h-[26rem] md:h-auto md:grow-[6] md:basis-0" : "h-16 md:h-auto md:grow md:basis-0",
            )}
          >
            <img
              src={IMAGES[s.id]}
              alt=""
              loading="lazy"
              width={1280}
              height={960}
              className={cn(
                "absolute inset-0 -z-10 size-full object-cover transition-[transform,filter] duration-[1.2s]",
                on ? "scale-100" : "scale-125 grayscale",
              )}
            />
            <div
              className={cn("absolute inset-0 -z-10 transition-opacity duration-700", on ? "industry-shade" : "bg-steel/80")}
              aria-hidden
            />

            <span className="absolute left-5 top-4 font-mono text-sm font-bold md:left-6 md:top-6">{num}</span>

            {!on && (
              <button
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="absolute inset-0 flex items-center pl-14 text-left font-display font-bold transition-colors hover:bg-primary/30 md:items-end md:justify-center md:pb-8 md:pl-0"
                aria-label={`${num}. ${t(s.title)}`}
              >
                <span className="md:rotate-180 md:[writing-mode:vertical-rl] md:text-lg">{t(s.title)}</span>
              </button>
            )}

            {on && (
              <div className="animate-rise absolute inset-x-0 bottom-0 p-5 md:max-w-xl md:p-10">
                <p className="eyebrow text-primary-glow">{t(s.eyebrow)}</p>
                <h3 className="text-shadow-hero mt-2 text-3xl font-bold leading-tight md:text-5xl">{t(s.title)}</h3>
                <p className="mt-3 max-w-md text-sm text-steel-foreground/85 md:text-base">{t(s.text)}</p>
                <Link
                  to={LINKS[s.id]}
                  className="mt-6 inline-flex items-center gap-3 rounded-sm bg-primary px-5 py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary-glow"
                >
                  {t(s.cta)} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            )}

            {on && (
              <span className="absolute inset-x-0 bottom-0 h-1 bg-steel-foreground/15" aria-hidden>
                <span
                  key={`${active}-${paused}`}
                  className={cn("block h-full origin-left bg-gradient-primary", !paused && "animate-fill")}
                  style={{ animationDuration: `${DURATION}ms`, transform: paused ? "scaleX(1)" : undefined }}
                />
              </span>
            )}
          </article>
        );
      })}
    </div>
  );
}
