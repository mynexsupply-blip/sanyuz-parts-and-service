import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CONTACTS } from "@/lib/site-data";
import { MachineIcon } from "./MachineIcon";
import { useT } from "@/lib/i18n/context";

export function CtaBand() {
  const { t } = useT();
  return (
    <section className="relative overflow-hidden bg-gradient-primary text-primary-foreground">
      <MachineIcon
        kind="crawler-cranes"
        className="pointer-events-none absolute -bottom-10 right-[38%] hidden h-64 w-64 opacity-15 lg:block"
      />
      <div className="container-site relative flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div>
          <h2 className="text-2xl font-bold md:text-4xl">{t("Нужна деталь или ремонт?")}</h2>
          <p className="mt-2 opacity-90">{t("Пришлите артикул или серийный номер — подберём за 15 минут.")}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="dark" size="xl" className="transition-transform hover:-translate-y-0.5">
            <Link to="/contacts">
              <MessageCircle /> {t("Оставить заявку")}
            </Link>
          </Button>
          <Button
            asChild
            variant="steel"
            size="xl"
            className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
          >
            <a href={CONTACTS.phoneHref}>
              <Phone /> {CONTACTS.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
