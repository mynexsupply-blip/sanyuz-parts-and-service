import { Bot, MessageCircle, Phone, Send, X } from "lucide-react";
import { useState } from "react";

import { CONTACTS, whatsappLink } from "@/lib/site-data";
import { useT } from "@/lib/i18n/context";

/** Always-visible contact button with WhatsApp, Telegram and phone. */
export function FloatingContact() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const items = [
    {
      href: whatsappLink(t("Здравствуйте! Нужна консультация по технике / запчастям SANY.")),
      label: "WhatsApp",
      icon: MessageCircle,
      external: true,
    },
    { href: CONTACTS.telegramBot, label: "Telegram-бот", icon: Bot, external: true },
    { href: CONTACTS.telegram, label: "Telegram менеджера", icon: Send, external: true },
    { href: CONTACTS.phoneHref, label: CONTACTS.phone, icon: Phone, external: false },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      {open &&
        items.map((it, i) => (
          <a
            key={it.label}
            href={it.href}
            target={it.external ? "_blank" : undefined}
            rel={it.external ? "noopener" : undefined}
            style={{ animationDelay: `${i * 60}ms` }}
            className="animate-rise flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-card-foreground shadow-card transition-colors hover:border-primary hover:text-primary"
          >
            <it.icon className="size-4 text-primary" />
            {t(it.label)}
          </a>
        ))}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? t("Скрыть контакты") : t("Связаться с нами")}
        className="relative grid size-14 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-elegant transition-transform hover:scale-105 active:scale-95"
      >
        {!open && <span className="animate-ping-soft absolute inset-2 rounded-full bg-primary/60" aria-hidden />}
        {open ? <X className="relative size-6" /> : <MessageCircle className="relative size-6" />}
      </button>
    </div>
  );
}
