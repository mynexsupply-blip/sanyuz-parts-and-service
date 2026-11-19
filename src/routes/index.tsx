import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Factory,
  FileText,
  Search,
  ShieldCheck,
  Truck,
  Warehouse,
  Wrench,
} from "lucide-react";
import { useState, type FormEvent } from "react";

import heroImg from "@/assets/hero-excavator.jpg";
import fleetImg from "@/assets/machines-fleet.jpg";
import partsImg from "@/assets/spare-parts.jpg";
import serviceImg from "@/assets/service-workshop.jpg";
import { CountUp } from "@/components/site/CountUp";
import { CtaBand } from "@/components/site/CtaBand";
import { IndustrySolutions } from "@/components/site/IndustrySolutions";
import { KineticBand } from "@/components/site/KineticBand";
import { MachineIcon } from "@/components/site/MachineIcon";
import { MachineMarquee } from "@/components/site/MachineMarquee";
import { ModelSpotlight } from "@/components/site/ModelSpotlight";
import { PartFinder } from "@/components/site/PartFinder";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StockCard } from "@/components/site/StockCard";
import { Button } from "@/components/ui/button";
import { CATEGORIES, HAMMERS, PROCESS, STATS, TRUST_STATS, pluralModels, whatsappLink } from "@/lib/site-data";
import { trackSpotlight } from "@/lib/spotlight";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sanyuz — техника, запчасти и сервис SANY в Узбекистане" },
      {
        name: "description",
        content:
          "Официальные поставки техники SANY, 4 500+ оригинальных запчастей на складе в Ташкенте и сервисное обслуживание.",
      },
      { property: "og:title", content: "Sanyuz — техника, запчасти и сервис SANY" },
      {
        property: "og:description",
        content: "Экскаваторы, погрузчики, самосвалы SANY. Запчасти со склада в Ташкенте, отгрузка день в день.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PILLARS = [
  {
    to: "/machines" as const,
    eyebrow: "01 · Техника",
    title: "Новая техника SANY",
    text: "Экскаваторы, самосвалы, погрузчики, краны и дорожная техника — 64 модели под ваши задачи.",
    image: fleetImg,
  },
  {
    to: "/parts" as const,
    eyebrow: "02 · Запчасти",
    title: "Оригинальные запчасти",
    text: "Фильтры, гидравлика, ходовая, уплотнения. Подбор по артикулу, модели или серийному номеру.",
    image: partsImg,
  },
  {
    to: "/service" as const,
    eyebrow: "03 · Сервис",
    title: "Сервис и ремонт",
    text: "ТО по регламенту завода, диагностика, ремонт в сервисе или на вашем объекте.",
    image: serviceImg,
  },
];

const REASONS = [
  { icon: Factory, title: "Прямые поставки", text: "Работаем напрямую с заводом SANY — без посредников." },
  { icon: Warehouse, title: "Склад в Ташкенте", text: "4 500+ позиций в наличии, отгрузка день в день." },
  { icon: BadgeCheck, title: "Точный подбор", text: "99.8% точность по каталожным номерам и серийнику." },
  { icon: ShieldCheck, title: "Гарантия", text: "Гарантия на запчасти и выполненные работы." },
  { icon: Clock, title: "Ответ за 24 часа", text: "Среднее время ответа менеджера — в течение дня." },
  { icon: Truck, title: "Доставка по стране", text: "Отправляем запчасти по всему Узбекистану." },
];

// Quick starts, as in the sanyuz.uz welcome window.
const QUICK = [
  { to: "/machines" as const, icon: Search, label: "Найти технику" },
  { to: "/contacts" as const, icon: FileText, label: "Запросить КП" },
  { to: "/service" as const, icon: Wrench, label: "Сервис и запчасти" },
];

function Index() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  function onSearch(e: FormEvent) {
    e.preventDefault();
    navigate({ to: "/parts", search: { q: q.trim() || undefined } });
  }

  const [clients, stock, accuracy, reply] = TRUST_STATS;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-steel text-steel-foreground">
        <img
          src={heroImg}
          alt="Экскаватор SANY в карьере на закате"
          className="animate-kenburns absolute inset-0 -z-10 size-full object-cover object-[78%_center] md:object-[65%_center]"
          width={1920}
          height={1088}
        />
        <div className="bg-hero-overlay absolute inset-0 -z-10" aria-hidden />
        <div className="container-site grid min-h-[calc(100svh-4rem)] content-end gap-10 pb-10 pt-28 md:min-h-[44rem] md:content-center md:py-24 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end">
          <div>
            <p className="eyebrow animate-rise inline-flex w-fit items-center gap-2.5 rounded-full border border-steel-foreground/15 bg-steel/70 px-3.5 py-2 text-steel-foreground backdrop-blur-md">
              <span className="relative flex size-2" aria-hidden>
                <span className="animate-ping-soft absolute inset-0 rounded-full bg-primary-glow" />
                <span className="relative size-2 rounded-full bg-primary-glow" />
              </span>
              Техника · запчасти · сервис
            </p>
            <h1 className="animate-rise text-shadow-hero mt-5 max-w-3xl text-[2.1rem] font-bold leading-[1.05] md:text-6xl">
              Поставщик техники и запчастей <span className="text-primary-glow">SANY</span> в Узбекистане
            </h1>
            <p className="animate-rise text-shadow-hero mt-5 max-w-xl text-base text-steel-foreground/85 md:text-lg">
              Подбор по каталожному номеру, модели или серийному номеру. Склад в Ташкенте — отгрузка день в
              день по подтверждённым позициям.
            </p>

            <form
              onSubmit={onSearch}
              className="animate-rise mt-8 flex w-full max-w-xl flex-col gap-2 rounded-md bg-steel-foreground/10 p-2 backdrop-blur-md sm:flex-row"
              role="search"
            >
              <label htmlFor="hero-search" className="sr-only">
                Поиск запчасти
              </label>
              <div className="flex flex-1 items-center gap-2 rounded-sm bg-card px-3 text-card-foreground">
                <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                <input
                  id="hero-search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Артикул, деталь или модель — SY215C"
                  className="h-12 w-full bg-transparent font-mono text-sm outline-none placeholder:text-muted-foreground"
                  maxLength={60}
                />
              </div>
              <Button type="submit" variant="hero" size="xl">
                Найти деталь
              </Button>
            </form>

            <nav className="animate-rise mt-4 flex flex-wrap gap-2" aria-label="Быстрый старт">
              {QUICK.map((qk) => (
                <Link
                  key={qk.label}
                  to={qk.to}
                  className="group inline-flex items-center gap-2 rounded-full border border-steel-foreground/20 bg-steel/50 px-3.5 py-2 text-sm font-semibold backdrop-blur-md transition-colors hover:border-primary-glow hover:bg-primary"
                >
                  <qk.icon className="size-4 text-primary-glow group-hover:text-primary-foreground" />
                  {qk.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="animate-rise hidden [animation-delay:300ms] lg:block">
            <StockCard />
          </div>
        </div>

        {/* Stats strip */}
        <div className="border-t border-steel-border bg-steel/80 backdrop-blur">
          <dl className="container-site grid grid-cols-2 md:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`py-5 md:py-7 ${i % 2 === 1 ? "pl-5 md:pl-8" : ""} ${i > 0 ? "md:border-l md:border-steel-border md:pl-8" : ""} ${i < 2 ? "border-b border-steel-border md:border-b-0" : ""}`}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold md:text-3xl">
                  <CountUp value={s.value} />
                </dd>
                <dd className="mt-1 text-xs text-steel-muted md:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <MachineMarquee />

      {/* Pillars */}
      <section className="container-site py-16 md:py-24">
        <SectionHeading
          eyebrow="Что мы делаем"
          title="Полный цикл для вашей техники SANY"
          lead="От покупки машины до каждой замены фильтра — один поставщик и одна ответственность."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PILLARS.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              className="reveal group relative overflow-hidden rounded-lg border border-border bg-card shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-elegant"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-sm bg-steel/80 px-2.5 py-1 font-mono text-xs text-steel-foreground backdrop-blur">
                  {p.eyebrow}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Подробнее <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
              <span
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-primary transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Part finder */}
      <section className="relative overflow-hidden bg-steel text-steel-foreground">
        <div className="blueprint absolute inset-0 opacity-30" aria-hidden />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 border-t border-dashed border-steel-border"
          aria-hidden
        >
          <MachineIcon kind="excavators" className="animate-drive absolute bottom-1 left-0 h-10 w-10 text-primary-glow/70" />
          <MachineIcon
            kind="dump-trucks"
            className="animate-drive absolute bottom-1 left-0 h-10 w-10 text-steel-muted/60 [animation-delay:-9s]"
          />
        </div>
        <div className="container-site relative pb-24 pt-16 md:pb-28 md:pt-20">
          <SectionHeading
            tone="light"
            eyebrow="Подбор запчастей"
            title="Введите серийный номер — покажем точный список узлов"
            lead="Мы исключаем неопределённость при поставке критически важных деталей: подбираем строго по конфигурации вашей машины."
          />
          <div className="mt-10">
            <PartFinder />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-site py-16 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Каталог"
            title="Техника по типам машин"
            lead="16 типов машин SANY — от мини-экскаваторов до проходческих комбайнов."
          />
          <Button asChild variant="outline" size="lg">
            <Link to="/machines">
              Весь каталог <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <Link
              key={c.slug}
              to="/machines"
              hash={c.slug}
              onPointerMove={trackSpotlight}
              className="spotlight group flex flex-col gap-4 bg-card p-4 transition-colors duration-300 hover:bg-steel hover:text-steel-foreground sm:p-6"
            >
              <span className="absolute right-4 top-4 font-mono text-[0.65rem] text-muted-foreground group-hover:text-steel-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <MachineIcon
                kind={c.slug}
                className="h-14 w-14 text-primary transition-transform duration-500 group-hover:translate-x-2 group-hover:animate-idle group-hover:text-primary-glow sm:h-20 sm:w-20"
              />
              <div className="flex-1">
                <h3 className="text-sm font-bold leading-snug sm:text-lg">{c.name}</h3>
                <p className="mt-1.5 hidden text-sm text-muted-foreground group-hover:text-steel-muted sm:block">
                  {c.summary}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground group-hover:text-steel-muted">
                  {pluralModels(c.count)}
                </span>
                <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1 group-hover:text-primary-glow" />
              </div>
            </Link>
          ))}
        </div>

        <a
          href={whatsappLink("Здравствуйте! Интересуют гидромолоты / адаптеры SANY.")}
          target="_blank"
          rel="noopener noreferrer"
          onPointerMove={trackSpotlight}
          className="spotlight reveal group mt-5 flex flex-col gap-5 overflow-hidden rounded-lg bg-steel p-6 text-steel-foreground sm:flex-row sm:items-center md:p-8"
        >
          <span className="grid size-20 shrink-0 place-items-center rounded-md bg-gradient-primary text-primary-foreground shadow-elegant">
            <MachineIcon kind="hammers" className="size-14 group-hover:animate-idle" />
          </span>
          <span className="flex-1">
            <span className="eyebrow text-primary-glow">Навесное оборудование</span>
            <span className="mt-1 block font-display text-xl font-bold md:text-2xl">{HAMMERS.name}</span>
            <span className="mt-1 block text-sm text-steel-muted">{HAMMERS.summary}</span>
          </span>
          <span className="inline-flex items-center gap-2 font-semibold text-primary-glow">
            Узнать наличие <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </a>
      </section>

      {/* Industries */}
      <section className="border-t border-border">
        <div className="container-site py-16 md:py-24">
          <SectionHeading
            eyebrow="Решения по отраслям"
            title="Техника под вашу задачу"
            lead="Подбираем комплект машин под отрасль — и обслуживаем весь парк одним договором."
          />
          <div className="mt-10">
            <IndustrySolutions />
          </div>
        </div>
      </section>

      {/* Model spotlight */}
      <section className="border-t border-border bg-secondary/60">
        <div className="container-site py-16 md:py-24">
          <SectionHeading
            eyebrow="Модельный ряд"
            title="Популярные модели SANY"
            lead="Выберите машину — покажем ключевые характеристики и подскажем цену и сроки поставки."
          />
          <div className="mt-10">
            <ModelSpotlight />
          </div>
        </div>
      </section>

      <KineticBand />

      {/* Process */}
      <section className="container-site pb-16 md:pb-24 [view-timeline-name:--process]">
        <SectionHeading eyebrow="Как мы работаем" title="От заявки до отгрузки — за один день" />
        <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
          {PROCESS.map((p, i) => (
            <li key={p.title} className="reveal">
              <span className="font-display text-6xl font-bold leading-none text-outline [--stroke:var(--primary)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ol>
        <div className="relative mt-10 hidden h-14 md:block" aria-hidden>
          <div className="absolute inset-x-0 bottom-2 border-t-2 border-dashed border-border" />
          <div className="process-fill absolute inset-x-0 bottom-2 h-0.5 origin-left bg-gradient-primary" />
          <MachineIcon kind="dump-trucks" className="process-truck absolute -bottom-1.5 left-0 h-14 w-14 text-primary" />
        </div>
      </section>

      {/* Reasons — bento */}
      <section className="border-t border-border bg-secondary/60">
        <div className="container-site py-16 md:py-24">
          <SectionHeading eyebrow="Почему Sanyuz" title="Надёжность, на которую можно опереться" />
          <dl className="mt-10 grid gap-4 md:grid-cols-4 md:grid-rows-2">
            {clients && (
              <div className="reveal relative overflow-hidden rounded-lg bg-gradient-primary p-7 text-primary-foreground shadow-elegant md:col-span-2 md:row-span-2 md:p-10">
                <MachineIcon
                  kind="excavators"
                  className="absolute -bottom-8 -right-6 h-56 w-56 opacity-20 md:h-72 md:w-72"
                />
                <dt className="sr-only">{clients.label}</dt>
                <dd className="relative font-display text-7xl font-bold leading-none md:text-8xl">
                  <CountUp value={clients.value} />
                </dd>
                <dd className="relative mt-3 text-lg font-semibold">{clients.label}</dd>
                <dd className="relative mt-3 max-w-xs text-sm opacity-90">
                  Строительные, дорожные и горнодобывающие компании по всему Узбекистану.
                </dd>
              </div>
            )}
            {stock && (
              <div className="reveal rounded-lg bg-steel p-6 text-steel-foreground">
                <dt className="sr-only">{stock.label}</dt>
                <Warehouse className="size-6 text-primary-glow" aria-hidden />
                <dd className="mt-4 font-display text-4xl font-bold">
                  <CountUp value={stock.value} />
                </dd>
                <dd className="mt-1 text-sm text-steel-muted">{stock.label}</dd>
              </div>
            )}
            {accuracy && (
              <div className="reveal rounded-lg border border-border bg-card p-6">
                <dt className="sr-only">{accuracy.label}</dt>
                <BadgeCheck className="size-6 text-primary" aria-hidden />
                <dd className="mt-4 font-display text-4xl font-bold text-primary">
                  <CountUp value={accuracy.value} />
                </dd>
                <dd className="mt-1 text-sm text-muted-foreground">{accuracy.label}</dd>
                <dd className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                  <span className="block h-full w-[99.8%] rounded-full bg-gradient-primary" />
                </dd>
              </div>
            )}
            {reply && (
              <div className="reveal flex items-center gap-6 rounded-lg border border-border bg-card p-6 md:col-span-2">
                <span className="grid size-16 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                  <Clock className="size-7" aria-hidden />
                </span>
                <div>
                  <dt className="sr-only">{reply.label}</dt>
                  <dd className="font-display text-4xl font-bold">
                    <CountUp value={reply.value} />
                  </dd>
                  <dd className="mt-1 text-sm text-muted-foreground">{reply.label}</dd>
                </div>
              </div>
            )}
          </dl>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r) => (
              <div
                key={r.title}
                onPointerMove={trackSpotlight}
                className="spotlight reveal group flex gap-4 overflow-hidden rounded-lg border border-border bg-card p-6"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <r.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
