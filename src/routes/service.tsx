import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ClipboardCheck, Cpu, ShieldCheck, Wrench } from "lucide-react";
import { useState } from "react";

import serviceImg from "@/assets/service-workshop.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { SERVICE_INTERVALS, serviceForHours } from "@/lib/site-data";
import { useT } from "@/lib/i18n/context";

export const Route = createFileRoute("/service")({
  head: () => ({
    meta: [
      { title: "Сервис и ремонт техники SANY в Ташкенте | Sanyuz" },
      {
        name: "description",
        content: "ТО по регламенту завода SANY, диагностика, ремонт гидравлики, двигателей и ходовой. Выезд на объект.",
      },
      { property: "og:title", content: "Сервис и ремонт техники SANY | Sanyuz" },
      {
        property: "og:description",
        content: "Техническое обслуживание, диагностика, ремонт и гарантийный сервис SANY в Узбекистане.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicePage,
});

const SERVICES = [
  {
    icon: ClipboardCheck,
    title: "Техническое обслуживание",
    text: "Регламентное ТО по часам наработки — как предписывает завод SANY.",
    items: ["Замена масел и фильтров", "Регламентные работы", "Проверка узлов и систем", "Отчёт с рекомендациями"],
  },
  {
    icon: Wrench,
    title: "Ремонт",
    text: "Ремонт любой сложности — от узла до капитального.",
    items: ["Гидравлика и двигатели", "Ходовая часть", "Электрика и электроника", "В сервисе или на объекте"],
  },
  {
    icon: Cpu,
    title: "Диагностика",
    text: "Точное определение неисправности до начала работ.",
    items: ["Электронная диагностика", "Поиск по кодам ошибок", "Проверка гидравлики", "Заключение и смета"],
  },
  {
    icon: ShieldCheck,
    title: "Гарантийный сервис",
    text: "Гарантийное обслуживание новой техники SANY.",
    items: ["Обслуживание в гарантию", "Замена узлов по гарантии", "Консультации инженеров", "Сервисные планы"],
  },
];

const PROCESS = [
  { title: "Заявка", text: "Оставьте заявку на сайте или позвоните — зафиксируем задачу." },
  { title: "Консультация", text: "Инженер уточнит детали, сроки и стоимость работ." },
  { title: "Согласование", text: "Согласуем смету, график и способ выполнения работ." },
  { title: "Выполнение", text: "Выполняем работы с сервисным актом и гарантией." },
];

function ServicePage() {
  const { t } = useT();
  const [hours, setHours] = useState("1000");
  const result = serviceForHours(Number(hours));

  return (
    <>
      <PageHero
        eyebrow={t("Сервис SANY")}
        title={t("Сервис и ремонт техники SANY")}
        lead={t("ТО, ремонт, диагностика и гарантийное обслуживание. Работаем с техникой любой наработки — от мини-экскаваторов до карьерных машин.")}
        image={serviceImg}
      >
        <Button asChild variant="hero" size="xl">
          <Link to="/contacts">{t("Записаться на сервис")}</Link>
        </Button>
      </PageHero>

      <section className="container-site py-16 md:py-24">
        <SectionHeading eyebrow={t("Услуги")} title={t("Что мы делаем")} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article key={s.title} className="rounded-lg border border-border bg-card p-6 shadow-card md:p-8">
              <span className="grid size-11 place-items-center rounded-sm bg-primary text-primary-foreground">
                <s.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{t(s.title)}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t(s.text)}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {s.items.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" /> {t(i)}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-steel text-steel-foreground">
        <div className="blueprint absolute inset-0 opacity-30" aria-hidden />
        <div className="container-site relative py-16 md:py-20">
          <SectionHeading tone="light" eyebrow={t("Как мы работаем")} title={t("Четыре шага до исправной машины")} />
          <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border border-steel-border bg-steel-border md:grid-cols-4">
            {PROCESS.map((p, i) => (
              <li key={p.title} className="bg-steel p-6">
                <span className="font-display text-4xl font-bold text-primary-glow">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{t(p.title)}</h3>
                <p className="mt-2 text-sm text-steel-muted">{t(p.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-site grid gap-10 py-16 md:grid-cols-[1fr_1.2fr] md:py-24">
        <div>
          <SectionHeading
            eyebrow={t("Калькулятор ТО")}
            title={t("Что менять при вашей наработке")}
            lead={t("Укажите моточасы — покажем, какие масла и фильтры нужны по типовому регламенту SANY.")}
          />
          <div className="mt-8">
            <label htmlFor="hours" className="text-sm font-semibold">
              {t("Наработка, моточасы")}
            </label>
            <input
              id="hours"
              type="number"
              inputMode="numeric"
              min={0}
              max={100000}
              step={250}
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="mt-2 h-12 w-full max-w-xs rounded-md border border-input bg-card px-3 font-mono text-lg outline-none focus:ring-2 focus:ring-ring"
            />
            <p className="mt-3 text-xs text-muted-foreground">
              {t("Интервалы типовые. Точный регламент для вашей машины уточнит инженер.")}
            </p>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-6 shadow-card md:p-8" aria-live="polite">
          {result ? (
            <>
              <p className="eyebrow text-primary">
                {t(result.label)} · {t("каждые {n} ч", { n: result.hours })}
              </p>
              <h3 className="mt-2 text-2xl font-bold">{t("Работы на {n} ч", { n: Math.floor(Number(hours) / 250) * 250 })}</h3>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {result.items.map((i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <Check className="size-4 shrink-0 text-primary" /> {t(i)}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8">
                <Link to="/contacts">{t("Заказать {label}", { label: t(result.label) })}</Link>
              </Button>
            </>
          ) : (
            <p className="text-muted-foreground">{t("Первое ТО проводится на 250 моточасах. Укажите наработку от 250 ч.")}</p>
          )}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
            {SERVICE_INTERVALS.map((i) => (
              <span key={i.label} className="rounded-sm bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground">
                {t(i.label)} · {t("{n} ч", { n: i.hours })}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
