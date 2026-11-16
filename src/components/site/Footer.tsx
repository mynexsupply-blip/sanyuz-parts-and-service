import { Link } from "@tanstack/react-router";

import { CONTACTS, NAV } from "@/lib/site-data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-steel text-steel-foreground">
      <div className="hazard-stripe h-2 opacity-90" aria-hidden />
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo tone="light" />
          <p className="max-w-sm text-sm text-steel-muted">
            Поставщик техники и оригинальных запчастей SANY в Узбекистане. Склад и сервис в Ташкенте.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4 text-steel-muted">Разделы</p>
          <ul className="space-y-2.5">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm font-semibold hover:text-primary-glow">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4 text-steel-muted">Связь</p>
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
            <li className="text-steel-muted">{CONTACTS.city}</li>
            <li className="text-steel-muted">{CONTACTS.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-steel-border">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-steel-muted md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} Sanyuz. Все права защищены.</span>
          <span>sanyuz.uz</span>
        </div>
      </div>
    </footer>
  );
}
