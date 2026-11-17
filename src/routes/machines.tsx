import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";

import fleetImg from "@/assets/machines-fleet.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { MachineIcon } from "@/components/site/MachineIcon";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { CATEGORIES, HAMMERS, MACHINES, pluralModels, whatsappLink } from "@/lib/site-data";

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
  }));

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
              className="group flex shrink-0 items-center gap-2 rounded-sm border border-input bg-card px-3 py-1.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              <MachineIcon kind={g.slug} className="size-6 text-primary group-hover:animate-idle" />
              {g.name}
            </a>
          ))}
          <a
            href={`#${HAMMERS.slug}`}
            className="group flex shrink-0 items-center gap-2 rounded-sm border border-input bg-card px-3 py-1.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            <MachineIcon kind="hammers" className="size-6 text-primary group-hover:animate-idle" />
            Гидромолоты
          </a>
        </div>
      </nav>

      <div className="container-site space-y-16 py-14 md:py-20">
        {groups.map((g) => (
          <section key={g.slug} id={g.slug} className="scroll-mt-32">
            <div className="flex items-center gap-4 border-b-2 border-foreground pb-4">
              <span className="grid size-16 shrink-0 place-items-center rounded-md bg-steel text-primary-glow md:size-20">
                <MachineIcon kind={g.slug} className="size-12 md:size-14" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-bold md:text-3xl">{g.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{g.summary}</p>
              </div>
              <span className="hidden shrink-0 rounded-sm bg-accent px-2.5 py-1 font-mono text-xs font-medium text-accent-foreground sm:block">
                {pluralModels(g.count)}
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((m) => (
                <article
                  key={m.model}
                  className="reveal group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card p-5 shadow-card transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-primary"
                >
                  <MachineIcon
                    kind={g.slug}
                    className="pointer-events-none absolute -bottom-4 -right-4 size-32 text-primary opacity-[0.07] transition-transform duration-500 group-hover:-translate-x-3 group-hover:opacity-15"
                  />
                  <div className="relative flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold">SANY {m.model}</h3>
                    <span className="rounded-sm bg-accent px-2 py-1 font-mono text-xs font-medium text-accent-foreground">
                      {m.weight}
                    </span>
                  </div>
                  <p className="relative mt-1 text-sm text-muted-foreground">{m.note}</p>
                  <dl className="relative mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-sm">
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
                  <div className="relative mt-auto flex gap-2 pt-6">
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
              <a
                href={whatsappLink(`Здравствуйте! Подберите, пожалуйста: ${g.name.toLowerCase()} SANY.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal group flex min-h-48 flex-col justify-between rounded-lg border-2 border-dashed border-input p-5 transition-colors hover:border-primary hover:bg-accent"
              >
                <MachineIcon kind={g.slug} className="size-14 text-muted-foreground transition-colors group-hover:animate-idle group-hover:text-primary" />
                <span>
                  <span className="block font-display text-lg font-bold">
                    {g.items.length ? "Другие модели" : "Модели по запросу"}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    Всего в линейке — {pluralModels(g.count)}. Подберём под вашу задачу.
                  </span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    <MessageCircle className="size-4" /> Подобрать модель
                  </span>
                </span>
              </a>
            </div>
          </section>
        ))}

        <section id={HAMMERS.slug} className="scroll-mt-32">
          <div className="relative overflow-hidden rounded-lg bg-steel p-6 text-steel-foreground md:p-10">
            <div className="blueprint absolute inset-0 opacity-30" aria-hidden />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
              <span className="grid size-24 shrink-0 place-items-center rounded-md bg-gradient-primary text-primary-foreground shadow-elegant">
                <MachineIcon kind="hammers" className="size-16" />
              </span>
              <div className="flex-1">
                <p className="eyebrow text-primary-glow">Навесное оборудование</p>
                <h2 className="mt-2 text-2xl font-bold md:text-3xl">{HAMMERS.name}</h2>
                <p className="mt-2 max-w-xl text-steel-muted">{HAMMERS.summary}</p>
              </div>
              <Button asChild variant="hero" size="xl">
                <a
                  href={whatsappLink("Здравствуйте! Интересуют гидромолоты / адаптеры SANY.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Узнать наличие
                </a>
              </Button>
            </div>
          </div>
        </section>
      </div>

      <CtaBand />
    </>
  );
}
