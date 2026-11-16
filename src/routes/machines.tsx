import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import fleetImg from "@/assets/machines-fleet.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { CATEGORIES, MACHINES, whatsappLink } from "@/lib/site-data";

export const Route = createFileRoute("/machines")({
  head: () => ({
    meta: [
      { title: "Техника SANY — экскаваторы, самосвалы, краны | Sanyuz" },
      {
        name: "description",
        content: "Каталог техники SANY в Узбекистане: экскаваторы, самосвалы, погрузчики, автокраны, грейдеры и катки.",
      },
      { property: "og:title", content: "Каталог техники SANY | Sanyuz" },
      {
        property: "og:description",
        content: "Модели SANY, которые мы продаём и обслуживаем в Узбекистане.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MachinesPage,
});

function MachinesPage() {
  const groups = CATEGORIES.map((c) => ({
    ...c,
    items: MACHINES.filter((m) => m.category === c.slug),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero
        eyebrow="Каталог техники"
        title="Техника SANY для строительства, дорог и карьеров"
        lead="Модели, которые мы продаём и обслуживаем в Узбекистане. Цены и сроки поставки — по запросу."
        image={fleetImg}
      />

      <nav className="sticky top-16 z-40 border-b border-border bg-background/95 backdrop-blur" aria-label="Типы техники">
        <div className="container-site flex gap-2 overflow-x-auto py-3">
          {groups.map((g) => (
            <a
              key={g.slug}
              href={`#${g.slug}`}
              className="shrink-0 rounded-sm border border-input bg-card px-3 py-1.5 text-sm font-semibold hover:border-primary hover:text-primary"
            >
              {g.name}
            </a>
          ))}
        </div>
      </nav>

      <div className="container-site space-y-16 py-14 md:py-20">
        {groups.map((g) => (
          <section key={g.slug} id={g.slug} className="scroll-mt-32">
            <div className="flex items-baseline justify-between gap-4 border-b-2 border-foreground pb-3">
              <h2 className="text-2xl font-bold md:text-3xl">{g.name}</h2>
              <span className="font-mono text-xs text-muted-foreground">{g.summary}</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((m) => (
                <article key={m.model} className="flex flex-col rounded-lg border border-border bg-card p-5 shadow-card">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold">SANY {m.model}</h3>
                    <span className="rounded-sm bg-accent px-2 py-1 font-mono text-xs font-medium text-accent-foreground">
                      {m.weight}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{m.note}</p>
                  <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-sm">
                    <div>
                      <dt className="eyebrow text-[0.65rem] text-muted-foreground">Двигатель</dt>
                      <dd className="mt-0.5 font-medium">{m.engine}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[0.65rem] text-muted-foreground">Мощность</dt>
                      <dd className="mt-0.5 font-medium">{m.power}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="eyebrow text-[0.65rem] text-muted-foreground">Ковш / рабочий орган</dt>
                      <dd className="mt-0.5 font-medium">{m.bucket}</dd>
                    </div>
                  </dl>
                  <div className="mt-5 flex gap-2 pt-1">
                    <Button asChild variant="default" className="flex-1">
                      <a
                        href={whatsappLink(`Здравствуйте! Интересует цена на SANY ${m.model}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Узнать цену
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to="/parts" search={{ q: m.model }}>
                        Запчасти <ArrowRight />
                      </Link>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <CtaBand />
    </>
  );
}
