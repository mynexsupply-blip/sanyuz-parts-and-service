import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CONTACTS } from "@/lib/site-data";

export function CtaBand() {
  return (
    <section className="bg-gradient-primary text-primary-foreground">
      <div className="container-site flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Нужна деталь или ремонт?</h2>
          <p className="mt-2 opacity-90">Пришлите артикул или серийный номер — подберём за 15 минут.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="dark" size="xl">
            <Link to="/contacts">
              <MessageCircle /> Оставить заявку
            </Link>
          </Button>
          <Button asChild variant="steel" size="xl" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10">
            <a href={CONTACTS.phoneHref}>
              <Phone /> {CONTACTS.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
