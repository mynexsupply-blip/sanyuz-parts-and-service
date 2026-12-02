import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { whatsappLink } from "@/lib/site-data";
import { useT } from "@/lib/i18n/context";

const TOPICS = ["Запчасти", "Сервис и ремонт", "Покупка техники", "Другое"] as const;

export function RequestForm({ defaultTopic = "Запчасти" }: { defaultTopic?: (typeof TOPICS)[number] }) {
  const { t } = useT();
  const [topic, setTopic] = useState<string>(defaultTopic);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const machine = String(data.get("machine") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (name.length < 2 || phone.replace(/\D/g, "").length < 7) {
      setError(t("Укажите имя и номер телефона."));
      return;
    }
    setError(null);

    const text = [
      t("Заявка с сайта sanyuz.uz — {topic}", { topic: t(topic) }),
      t("Имя: {v}", { v: name }),
      t("Телефон: {v}", { v: phone }),
      machine && t("Техника / серийный номер: {v}", { v: machine }),
      message && t("Сообщение: {v}", { v: message }),
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">{t("Тема обращения")}</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((tp) => (
            <button
              key={tp}
              type="button"
              onClick={() => setTopic(tp)}
              aria-pressed={topic === tp}
              className={`rounded-sm border px-3 py-2 text-sm font-semibold transition-colors ${
                topic === tp
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-card text-foreground hover:border-primary"
              }`}
            >
              {t(tp)}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">{t("Имя")}</Label>
          <Input id="name" name="name" autoComplete="name" maxLength={80} className="h-11 bg-card" required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">{t("Телефон")}</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+998 __ ___ __ __"
            maxLength={20}
            className="h-11 bg-card"
            required
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="machine">{t("Модель или серийный номер")}</Label>
        <Input id="machine" name="machine" placeholder={t("Например, SY215C")} maxLength={80} className="h-11 bg-card font-mono" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message">{t("Что нужно?")}</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          maxLength={1000}
          placeholder={t("Артикул, название детали или описание неисправности")}
          className="bg-card"
        />
      </div>

      {error && <p className="text-sm font-semibold text-destructive">{error}</p>}

      <Button type="submit" variant="hero" size="xl" className="w-full sm:w-auto">
        <Send /> {t("Отправить в WhatsApp")}
      </Button>
      <p className="text-xs text-muted-foreground">
        {t("Заявка откроется в WhatsApp — менеджер ответит в рабочее время.")}
      </p>
    </form>
  );
}
