import { Link } from "@tanstack/react-router";

import { MessageCircle, Send } from "lucide-react";

import { CATEGORIES, CONTACTS, NAV, whatsappLink } from "@/lib/site-data";
import { MachineIcon } from "./MachineIcon";
import { Logo } from "./Logo";
import { useT } from "@/lib/i18n/context";

export function Footer() {
  const { t } = useT();
  return (
    <footer className="bg-steel text-steel-foreground">
      <div className="hazard-stripe h-2 opacity-90" aria-hidden />
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo tone="light" />
          <p className="max-w-sm text-sm text-steel-muted">
            {t("Поставщик техники и оригинальных запчастей SANY в Узбекистане. Склад и сервис в Ташкенте.")}
          </p>
          <div className="flex gap-2">
            <a
              href={whatsappLink(t("Здравствуйте!"))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid size-10 place-items-center rounded-sm border border-steel-border transition-colors hover:border-primary-glow hover:bg-primary"
            >
              <MessageCircle className="size-4" />
            </a>
            <a
              href={CONTACTS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="grid size-10 place-items-center rounded-sm border border-steel-border transition-colors hover:border-primary-glow hover:bg-primary"
            >
              <Send className="size-4" />
            </a>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-4 text-steel-muted">{t("Разделы")}</p>
          <ul className="space-y-2.5">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm font-semibold hover:text-primary-glow">
                  {t(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4 text-steel-muted">{t("Связь")}</p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href={CONTACTS.phoneHref} className="font-mono hover:text-primary-glow">
                {CONTACTS.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACTS.email}`} className="hover:text-primary-glow">
                {CONTACTS.email}
              </a>
            </li>
            <li className="text-steel-muted">{t(CONTACTS.city)}</li>
            <li className="text-steel-muted">{t(CONTACTS.hours)}</li>
          </ul>
        </div>
      </div>
      <div className="container-site overflow-hidden" aria-hidden>
        <div className="flex justify-between gap-4 text-steel-muted/50">
          {CATEGORIES.slice(0, 8).map((c) => (
            <MachineIcon key={c.slug} kind={c.slug} className="h-8 w-8 shrink-0 md:h-10 md:w-10" />
          ))}
        </div>
        <p className="mt-4 select-none text-center font-display text-[21vw] font-bold leading-[0.85] tracking-tighter text-outline [--stroke:var(--steel-border)] xl:text-[17rem]">
          SANYUZ
        </p>
      </div>
      <div className="border-t border-steel-border">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-steel-muted md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} Sanyuz. {t("Все права защищены.")}</span>
          <span>sanyuz.uz</span>
        </div>
      </div>
    </footer>
  );
}
