import { MessageCircle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CATEGORIES, MACHINES, whatsappLink, type Machine } from "@/lib/site-data";
import { MachineIcon } from "./MachineIcon";
import { useT } from "@/lib/i18n/context";

const ROWS: { label: string; get: (m: Machine) => string }[] = [
  { label: "Тип", get: (m) => CATEGORIES.find((c) => c.slug === m.category)?.name ?? "" },
  { label: "Масса / грузоподъёмность", get: (m) => m.weight },
  { label: "Двигатель", get: (m) => m.engine },
  { label: "Мощность", get: (m) => m.power },
  { label: "Ковш / рабочий орган", get: (m) => m.bucket },
  { label: "Назначение", get: (m) => m.note },
];

type Props = {
  models: string[];
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onRemove: (model: string) => void;
};

/** Side-by-side spec table for up to three SANY models. */
export function CompareDialog({ models, open, onOpenChange, onRemove }: Props) {
  const { t } = useT();
  const items = models.map((m) => MACHINES.find((x) => x.model === m)).filter((m): m is Machine => Boolean(m));
  const maxPower = Math.max(1, ...items.map((m) => parseFloat(m.power)));
  const message = t("Здравствуйте! Прошу цены и сроки поставки: {models}.", { models: items.map((m) => `SANY ${m.model}`).join(", ") });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{t("Сравнение моделей")}</DialogTitle>
          <DialogDescription>{t("Ключевые характеристики рядом. Точную комплектацию уточним под вашу задачу.")}</DialogDescription>
        </DialogHeader>

        <div className="-mx-6 overflow-x-auto px-6">
          <table className="w-full min-w-[34rem] border-collapse text-sm">
            <thead>
              <tr>
                <th className="w-40" />
                {items.map((m) => (
                  <th key={m.model} className="p-3 text-left align-bottom">
                    <div className="relative rounded-md bg-steel p-4 text-steel-foreground">
                      <button
                        type="button"
                        onClick={() => onRemove(m.model)}
                        aria-label={t("Убрать {model} из сравнения", { model: m.model })}
                        className="absolute right-2 top-2 grid size-7 place-items-center rounded-sm text-steel-muted transition-colors hover:bg-steel-border hover:text-steel-foreground"
                      >
                        <X className="size-4" />
                      </button>
                      <MachineIcon kind={m.category} className="size-14 text-primary-glow" />
                      <p className="mt-2 font-display text-lg font-bold">{m.model}</p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label} className="border-t border-border">
                  <th scope="row" className="eyebrow py-3 pr-3 text-left text-[0.65rem] font-medium text-muted-foreground">
                    {t(r.label)}
                  </th>
                  {items.map((m) => (
                    <td key={m.model} className="p-3 font-medium">
                      {t(r.get(m))}
                      {r.label === "Мощность" && (
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-gradient-primary"
                            style={{ width: `${(parseFloat(m.power) / maxPower) * 100}%` }}
                          />
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Button asChild variant="hero" size="xl" className="mt-2">
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
            <MessageCircle /> {t("Запросить цены на все модели")}
          </a>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
