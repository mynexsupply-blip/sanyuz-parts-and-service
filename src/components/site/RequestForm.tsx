import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { whatsappLink } from "@/lib/site-data";

const TOPICS = ["Запчасти", "Сервис и ремонт", "Покупка техники", "Другое"] as const;

export function RequestForm({ defaultTopic = "Запчасти" }: { defaultTopic?: (typeof TOPICS)[number] }) {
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
      setError("Укажите имя и номер телефона.");
      return;
    }
    setError(null);

    const text = [
      `Заявка с сайта sanyuz.uz — ${topic}`,
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      machine && `Техника / серийный номер: ${machine}`,
      message && `Сообщение: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Тема обращения</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              aria-pressed={topic === t}
              className={`rounded-sm border px-3 py-2 text-sm font-semibold transition-colors ${
                topic === t
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-card text-foreground hover:border-primary"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Имя</Label>
          <Input id="name" name="name" autoComplete="name" maxLength={80} className="h-11 bg-card" required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Телефон</Label>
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
        <Label htmlFor="machine">Модель или серийный номер</Label>
        <Input id="machine" name="machine" placeholder="Например, SY215C" maxLength={80} className="h-11 bg-card font-mono" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message">Что нужно?</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          maxLength={1000}
          placeholder="Артикул, название детали или описание неисправности"
          className="bg-card"
        />
      </div>

      {error && <p className="text-sm font-semibold text-destructive">{error}</p>}

      <Button type="submit" variant="hero" size="xl" className="w-full sm:w-auto">
        <Send /> Отправить в WhatsApp
      </Button>
      <p className="text-xs text-muted-foreground">
        Заявка откроется в WhatsApp — менеджер ответит в рабочее время.
      </p>
    </form>
  );
}
