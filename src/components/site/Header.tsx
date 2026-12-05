import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { CONTACTS, NAV } from "@/lib/site-data";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { SiteSearch } from "./SiteSearch";
import { useT } from "@/lib/i18n/context";

export function Header() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md transition-shadow ${scrolled ? "shadow-card" : ""}`}
    >
      <div className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-primary" aria-hidden />
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label={t("Основное меню")}>
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative rounded-sm px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-foreground hover:after:scale-x-100"
              activeProps={{ className: "text-primary hover:text-primary after:scale-x-100" }}
            >
              {t(item.label)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <SiteSearch />
          <a href={CONTACTS.phoneHref} className="hidden font-mono text-sm font-medium text-foreground lg:inline">
            {CONTACTS.phone}
          </a>
          <Button asChild variant="hero">
            <Link to="/contacts">{t("Оставить заявку")}</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <SiteSearch compact />
          <Button asChild variant="ghost" size="icon" aria-label={t("Позвонить")}>
            <a href={CONTACTS.phoneHref}>
              <Phone />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? t("Закрыть меню") : t("Открыть меню")}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background md:hidden" aria-label={t("Мобильное меню")}>
          <div className="container-site flex flex-col py-3">
            <div className="mb-2 flex items-center justify-between border-b border-border pb-3">
              <span className="eyebrow text-muted-foreground">{t("Язык")}</span>
              <LanguageSwitcher />
            </div>
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3.5 font-display text-base font-semibold text-foreground last:border-0"
                activeProps={{ className: "text-primary" }}
              >
                {t(item.label)}
              </Link>
            ))}
            <Button asChild variant="hero" size="xl" className="mt-3">
              <Link to="/contacts" onClick={() => setOpen(false)}>
                {t("Оставить заявку")}
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
