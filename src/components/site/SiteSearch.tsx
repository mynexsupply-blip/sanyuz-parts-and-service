import { useNavigate } from "@tanstack/react-router";
import { FileText, Package, Search } from "lucide-react";
import { useEffect, useState } from "react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CATEGORIES, MACHINES, NAV, PARTS } from "@/lib/site-data";
import { MachineIcon } from "./MachineIcon";

/** Site-wide search over models, machine types, parts and pages (Ctrl/⌘ + K). */
export function SiteSearch({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Only the desktop instance owns the shortcut, so one dialog opens.
    if (compact) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [compact]);

  const go = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Поиск по сайту"
        className={
          compact
            ? "grid size-9 place-items-center rounded-md text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            : "group flex h-9 items-center gap-2 rounded-md border border-input bg-card px-2.5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
        }
      >
        <Search className="size-4" />
        {!compact && (
          <>
            <span className="hidden xl:inline">Модель, артикул…</span>
            <kbd className="hidden rounded-sm border border-border bg-muted px-1.5 font-mono text-[0.65rem] xl:inline">
              Ctrl K
            </kbd>
          </>
        )}
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <DialogTitle className="sr-only">Поиск по сайту</DialogTitle>
        <DialogDescription className="sr-only">Найдите модель SANY, тип техники или запчасть</DialogDescription>
        <CommandInput placeholder="Модель, тип техники, артикул или деталь…" />
        <CommandList className="max-h-[60vh]">
          <CommandEmpty>
            Ничего не нашли. Напишите нам — подберём по серийному номеру.
          </CommandEmpty>
          <CommandGroup heading="Модели SANY">
            {MACHINES.map((m) => (
              <CommandItem
                key={m.model}
                value={`${m.model} ${m.note} ${CATEGORIES.find((c) => c.slug === m.category)?.name ?? ""}`}
                onSelect={() => go(() => navigate({ to: "/machines", hash: `model-${m.model}` }))}
              >
                <MachineIcon kind={m.category} className="!size-6 text-primary" />
                <span className="font-semibold">SANY {m.model}</span>
                <span className="ml-auto truncate text-xs text-muted-foreground">{m.note}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Типы техники">
            {CATEGORIES.map((c) => (
              <CommandItem
                key={c.slug}
                value={`тип ${c.name} ${c.summary}`}
                onSelect={() => go(() => navigate({ to: "/machines", hash: c.slug }))}
              >
                <MachineIcon kind={c.slug} className="!size-6 text-primary" />
                {c.name}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Запчасти">
            {PARTS.map((p) => (
              <CommandItem
                key={p.sku}
                value={`${p.sku} ${p.name} ${p.models.join(" ")}`}
                onSelect={() => go(() => navigate({ to: "/parts", search: { q: p.sku } }))}
              >
                <Package className="text-primary" />
                <span>{p.name}</span>
                <span className="ml-auto font-mono text-xs text-muted-foreground">{p.sku}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Разделы">
            {NAV.map((n) => (
              <CommandItem key={n.to} value={`раздел ${n.label}`} onSelect={() => go(() => navigate({ to: n.to }))}>
                <FileText className="text-primary" />
                {n.label}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
