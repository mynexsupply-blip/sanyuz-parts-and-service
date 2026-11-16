import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Factory,
  Search,
  ShieldCheck,
  Truck,
  Warehouse,
} from "lucide-react";
import { useState, type FormEvent } from "react";

import heroImg from "@/assets/hero-excavator.jpg";
import fleetImg from "@/assets/machines-fleet.jpg";
import partsImg from "@/assets/spare-parts.jpg";
import serviceImg from "@/assets/service-workshop.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { CATEGORIES, STATS } from "@/lib/site-data";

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

const STEPS = ["SANY", "Модель", "Серийный номер", "Система", "Узел"];

function Index() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  function onSearch(e: FormEvent) {
    e.preventDefault();
    navigate({ to: "/parts", search: { q: q.trim() || undefined } });
  }

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-steel text-steel-foreground">
        <img
          src={heroImg}
          alt="Экскаватор SANY в карьере на закате"
          className="absolute inset-0 -z-10 size-full object-cover object-[65%_center]"
          width={1920}
          height={1088}
        />
        <div className="bg-hero-overlay absolute inset-0 -z-10" aria-hidden />
        <div className="container-site flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-10 pt-28 md:min-h-[44rem] md:justify-center md:py-24">
          <p className="eyebrow animate-rise flex items-center gap-3 text-primary-glow">
            <span className="h-px w-8 bg-primary-glow" aria-hidden />
            Техника · оригинальные запчасти · сервис
          </p>
          <h1 className="animate-rise mt-5 max-w-3xl text-[2.1rem] font-bold leading-[1.05] md:text-6xl">
            Поставщик техники и запчастей <span className="text-primary-glow">SANY</span> в Узбекистане
          </h1>
          <p className="animate-rise mt-5 max-w-xl text-base text-steel-muted md:text-lg">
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
                <dd className="font-display text-2xl font-bold md:text-3xl">{s.value}</dd>
                <dd className="mt-1 text-xs text-steel-muted md:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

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
              className="group overflow-hidden rounded-lg border border-border bg-card shadow-card transition-transform hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="eyebrow text-primary">{p.eyebrow}</p>
                <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Подробнее <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Part picking path */}
      <section className="relative overflow-hidden bg-steel text-steel-foreground">
        <div className="blueprint absolute inset-0 opacity-30" aria-hidden />
        <div className="container-site relative grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-20">
          <SectionHeading
            tone="light"
            eyebrow="Подбор запчастей"
            title="Введите серийный номер — покажем точный список узлов"
            lead="Мы исключаем неопределённость при поставке критически важных деталей: подбираем строго по конфигурации вашей машины."
          />
          <ol className="space-y-3">
            {STEPS.map((step, i) => (
              <li
                key={step}
                className="flex items-center gap-4 rounded-md border border-steel-border bg-steel/60 px-5 py-4"
              >
                <span className="font-mono text-sm text-primary-glow">0{i + 1}</span>
                <span className="font-display font-semibold">{step}</span>
                {i < STEPS.length - 1 && (
                  <ArrowRight className="ml-auto size-4 rotate-90 text-steel-muted" aria-hidden />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Categories */}
      <section className="container-site py-16 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Каталог" title="Техника по типам машин" />
          <Button asChild variant="outline" size="lg">
            <Link to="/machines">
              Весь каталог <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to="/machines"
              hash={c.slug}
              className="group flex flex-col justify-between gap-6 bg-card p-6 transition-colors hover:bg-accent"
            >
              <div>
                <h3 className="text-lg font-bold">{c.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.summary}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">
                  {c.count} {c.count === 1 ? "модель" : c.count < 5 ? "модели" : "моделей"}
                </span>
                <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Reasons */}
      <section className="border-t border-border bg-secondary/60">
        <div className="container-site py-16 md:py-24">
          <SectionHeading eyebrow="Почему Sanyuz" title="Надёжность, на которую можно опереться" />
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r) => (
              <div key={r.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-primary text-primary-foreground">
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
