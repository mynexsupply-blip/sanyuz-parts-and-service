import { createFileRoute } from "@tanstack/react-router";
import { Bot, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { RequestForm } from "@/components/site/RequestForm";
import { CONTACTS } from "@/lib/site-data";
import { useT } from "@/lib/i18n/context";

export const Route = createFileRoute("/contacts")({
  head: () => ({
    meta: [
      { title: "Контакты и заявка — Sanyuz, Ташкент" },
      {
        name: "description",
        content: "Свяжитесь с Sanyuz: телефон +998 93 007 33 18, WhatsApp, Telegram, info@sanyuz.uz. Ташкент, Узбекистан.",
      },
      { property: "og:title", content: "Контакты Sanyuz — техника и запчасти SANY" },
      {
        property: "og:description",
        content: "Оставьте заявку на запчасти, сервис или покупку техники SANY.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactsPage,
});

const CHANNELS = [
  { icon: Phone, label: "Телефон", value: CONTACTS.phone, href: CONTACTS.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: "WhatsApp", href: CONTACTS.whatsapp },
  { icon: Bot, label: "Telegram", value: "Telegram-бот", href: CONTACTS.telegramBot },
  { icon: Send, label: "Telegram", value: "Telegram менеджера", href: CONTACTS.telegram },
  { icon: Mail, label: "Почта", value: CONTACTS.email, href: `mailto:${CONTACTS.email}` },
];

function ContactsPage() {
  const { t } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("Контакты")}
        title={t("Оставьте заявку — ответим в течение дня")}
        lead={t("Пришлите артикул, модель или серийный номер машины. Подберём запчасть, рассчитаем ТО или подготовим предложение по технике.")}
      />

      <section className="container-site grid gap-10 py-14 md:grid-cols-[1.3fr_1fr] md:py-20">
        <div className="rounded-lg border border-border bg-card p-5 shadow-card md:p-8">
          <h2 className="text-xl font-bold md:text-2xl">{t("Заявка")}</h2>
          <div className="mt-6">
            <RequestForm />
          </div>
        </div>

        <aside className="space-y-4">
          {CHANNELS.map((c) => (
            <a
              key={c.href}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener" : undefined}
              className="group flex items-center gap-4 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-accent text-accent-foreground group-hover:bg-primary group-hover:text-primary-foreground">
                <c.icon className="size-5" />
              </span>
              <span>
                <span className="eyebrow block text-[0.65rem] text-muted-foreground">{t(c.label)}</span>
                <span className="font-display text-base font-semibold">{t(c.value)}</span>
              </span>
            </a>
          ))}
          <div className="rounded-lg bg-steel p-6 text-steel-foreground">
            <p className="flex items-center gap-3">
              <MapPin className="size-5 text-primary-glow" /> {t(CONTACTS.city)}
            </p>
            <p className="mt-3 flex items-center gap-3">
              <Clock className="size-5 text-primary-glow" /> {t(CONTACTS.hours)}
            </p>
            <p className="mt-4 text-sm text-steel-muted">{t("Склад и сервисный центр — в Ташкенте. Доставка по всему Узбекистану.")}</p>
          </div>
        </aside>
      </section>

      <section className="container-site pb-16 md:pb-24">
        <h2 className="text-2xl font-bold md:text-3xl">{t("Мы на карте")}</h2>
        <p className="mt-2 text-muted-foreground">
          {t("Офис и склад в Ташкенте. Приезжайте или оставьте заявку — подберём технику и запчасти.")}
        </p>
        <div className="mt-6 overflow-hidden rounded-lg border border-border shadow-card">
          <iframe
            title="Sanyuz на карте"
            src="https://yandex.ru/map-widget/v1/?oid=193502273419&ol=biz&z=16"
            width="100%"
            className="block h-[300px] w-full md:h-[400px]"
            loading="lazy"
          />
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-sm">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" /> {t(CONTACTS.address)}
          </p>
          <a
            href={CONTACTS.yandexMap}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            {t("Открыть в Яндекс Картах")} <ExternalLink className="size-4" />
          </a>
        </div>
      </section>
    </>
  );
}
