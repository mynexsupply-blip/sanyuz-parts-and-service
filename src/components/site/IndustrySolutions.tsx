import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import buildingImg from "@/assets/industry-building.jpg";
import logisticsImg from "@/assets/industry-logistics.jpg";
import miningImg from "@/assets/industry-mining.jpg";
import roadsImg from "@/assets/industry-roads.jpg";
import { CATEGORIES, INDUSTRIES } from "@/lib/site-data";
import { MachineIcon } from "./MachineIcon";
import { useT } from "@/lib/i18n/context";

const IMAGES: Record<string, string> = {
  mining: miningImg,
  roads: roadsImg,
  building: buildingImg,
  logistics: logisticsImg,
};

/** Solutions by industry: tall photo cards with the machine types each industry needs. */
export function IndustrySolutions() {
  const { t } = useT();
  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
      {INDUSTRIES.map((ind, i) => (
        <article
          key={ind.slug}
          className="reveal group relative isolate flex min-h-[30rem] w-[78vw] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-lg bg-steel text-steel-foreground sm:w-[22rem] md:w-auto"
        >
          <img
            src={IMAGES[ind.slug]}
            alt={t(ind.name)}
            loading="lazy"
            width={1024}
            height={1280}
            className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="industry-shade absolute inset-0 -z-10 transition-opacity duration-500" aria-hidden />

          <span className="absolute left-5 top-5 font-mono text-xs text-steel-foreground/80">
            {String(i + 1).padStart(2, "0")} / {String(INDUSTRIES.length).padStart(2, "0")}
          </span>

          <div className="p-5 pt-16 md:p-6 md:pt-16">
            <h3 className="text-xl font-bold leading-tight lg:text-[1.4rem]">{t(ind.name)}</h3>
            <div className="grid transition-[grid-template-rows] duration-500 lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-within:grid-rows-[1fr]">
              <p className="overflow-hidden text-sm text-steel-foreground/85">
                <span className="block pt-2">{t(ind.text)}</span>
              </p>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {ind.kinds.map((k) => {
                const cat = CATEGORIES.find((c) => c.slug === k);
                return (
                  <li key={k}>
                    <Link
                      to="/machines"
                      hash={k}
                      title={t(cat?.name ?? "")}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-steel-foreground/25 bg-steel/60 px-2 py-1 text-xs font-semibold backdrop-blur transition-colors hover:border-primary-glow hover:bg-primary hover:text-primary-foreground"
                    >
                      <MachineIcon kind={k} className="size-5 shrink-0" />
                      {t(cat?.name ?? "")}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              to="/machines"
              hash={ind.kinds[0] ?? ""}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-glow"
            >
              {t("Подобрать технику")}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <span
            className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-primary transition-transform duration-500 group-hover:scale-x-100"
            aria-hidden
          />
        </article>
      ))}
    </div>
  );
}
