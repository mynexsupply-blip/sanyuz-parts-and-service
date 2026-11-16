export const CONTACTS = {
  phone: "+998 93 007 33 18",
  phoneHref: "tel:+998930073318",
  whatsapp: "https://wa.me/998930073318",
  telegram: "https://t.me/+998930073318",
  email: "info@sanyuz.uz",
  city: "Ташкент, Узбекистан",
  hours: "Пн–Пт 09:00–18:00",
} as const;

export const NAV = [
  { to: "/machines", label: "Техника" },
  { to: "/parts", label: "Запчасти" },
  { to: "/service", label: "Сервис" },
  { to: "/contacts", label: "Контакты" },
] as const;

export const STATS = [
  { value: "4 500+", label: "позиций на складе" },
  { value: "15 мин", label: "подбор детали" },
  { value: "64", label: "модели техники" },
  { value: "1 день", label: "отгрузка со склада" },
];

export type MachineCategory = {
  slug: string;
  name: string;
  count: number;
  summary: string;
};

export const CATEGORIES: MachineCategory[] = [
  { slug: "excavators", name: "Экскаваторы", count: 19, summary: "От мини 1.75 т до карьерных 125 т" },
  { slug: "dump-trucks", name: "Самосвалы", count: 2, summary: "Карьерные и шахтные 60–105 т" },
  { slug: "loaders", name: "Погрузчики", count: 3, summary: "Фронтальные 4–5 т, ковш до 4 м³" },
  { slug: "cranes", name: "Автокраны", count: 3, summary: "25–45 т, стрела до 45 м" },
  { slug: "graders", name: "Автогрейдеры", count: 3, summary: "15.6–18 т, отвал 4.27 м" },
  { slug: "rollers", name: "Дорожные катки", count: 6, summary: "Грунтовые, тандемные, пневмоколёсные 3–20 т" },
  { slug: "pavers", name: "Асфальтоукладчики", count: 2, summary: "Ширина укладки до 9 м" },
  { slug: "tractors", name: "Седельные тягачи", count: 1, summary: "Перевозка техники до 40 т" },
];

export type Machine = {
  model: string;
  category: string;
  weight: string;
  engine: string;
  power: string;
  bucket: string;
  note: string;
};

export const MACHINES: Machine[] = [
  { model: "SY16C", category: "excavators", weight: "1.75 т", engine: "Yanmar 3TNV80F", power: "14.6 кВт", bucket: "0.04 м³", note: "Мини-экскаватор для стеснённых условий" },
  { model: "SY35U", category: "excavators", weight: "3.5 т", engine: "Kubota V2203", power: "25 кВт", bucket: "0.11 м³", note: "Нулевой хвост, универсальный" },
  { model: "SY50U", category: "excavators", weight: "5.3 т", engine: "Yanmar 4TNV88", power: "29.1 кВт", bucket: "0.15 м³", note: "Усиленная надёжность" },
  { model: "SY155W", category: "excavators", weight: "13.5 т", engine: "ISUZU 4HK1", power: "120 кВт", bucket: "0.6 м³", note: "Колёсный, для города и дорог" },
  { model: "SY215C", category: "excavators", weight: "21.5 т", engine: "ISUZU 4HK1", power: "128 кВт", bucket: "1.0 м³", note: "Флагман среднего класса" },
  { model: "SY245H", category: "excavators", weight: "25.5 т", engine: "ISUZU 6HK1", power: "147 кВт", bucket: "1.3 м³", note: "Производительный 25-тонник" },
  { model: "SY365H", category: "excavators", weight: "36 т", engine: "ISUZU 6UZ1", power: "212 кВт", bucket: "1.8 м³", note: "Для карьеров и горных работ" },
  { model: "SY750H", category: "excavators", weight: "75 т", engine: "Cummins QSX15", power: "352 кВт", bucket: "4.6 м³", note: "Карьерный тяжёлый класс" },
  { model: "SKT90S", category: "dump-trucks", weight: "60 т", engine: "Weichai WP12G460", power: "338 кВт", bucket: "33–35 м³", note: "Шахтный самосвал" },
  { model: "SKT105E", category: "dump-trucks", weight: "105 т", engine: "Cummins QSK19", power: "567 кВт", bucket: "50 м³", note: "Карьерный, электромеханический" },
  { model: "SW405K", category: "loaders", weight: "4 т", engine: "Weichai WP6", power: "162 кВт", bucket: "2.4 м³", note: "Фронтальный погрузчик" },
  { model: "SW956K", category: "loaders", weight: "5 т", engine: "Weichai WD10", power: "175 кВт", bucket: "3.0–4.0 м³", note: "Погрузка и планировка" },
  { model: "STC250", category: "cranes", weight: "25 т", engine: "Weichai WP7", power: "199 кВт", bucket: "стрела 42 м", note: "Автокран на шасси SANY" },
  { model: "STC450", category: "cranes", weight: "45 т", engine: "Weichai WP10", power: "247 кВт", bucket: "стрела 45 м", note: "Грузовой момент до 1600 кН·м" },
  { model: "STG190C", category: "graders", weight: "15.6 т", engine: "Shangchai SC9D", power: "140 кВт", bucket: "отвал 4.27 м", note: "Профилирование дорог" },
  { model: "SSR220C", category: "rollers", weight: "20 т", engine: "Shangchai SC8D", power: "140 кВт", bucket: "вальцы 2.17 м", note: "Грунтовый каток" },
  { model: "STR130C", category: "rollers", weight: "13 т", engine: "Cummins QSB4.5", power: "97 кВт", bucket: "тандем", note: "Тандемный для асфальта" },
  { model: "SAP90C", category: "pavers", weight: "26 т", engine: "Deutz TCD2013", power: "186 кВт", bucket: "до 9 м", note: "Асфальтоукладчик" },
  { model: "SYM4250T", category: "tractors", weight: "40 т", engine: "Weichai WP13", power: "382 кВт", bucket: "6×4", note: "Седельный тягач" },
];

export type Part = {
  sku: string;
  name: string;
  system: string;
  models: string[];
  inStock: boolean;
};

export const PART_SYSTEMS = [
  "Все",
  "Фильтры",
  "Двигатель",
  "Гидравлика",
  "Ходовая",
  "Электрика",
  "Уплотнения",
  "Рабочее оборудование",
] as const;

// Example positions for the search demo; replace with the real catalog when available.
export const PARTS: Part[] = [
  { sku: "60101257", name: "Фильтр масляный двигателя", system: "Фильтры", models: ["SY215C", "SY155W"], inStock: true },
  { sku: "60101258", name: "Фильтр топливный тонкой очистки", system: "Фильтры", models: ["SY215C", "SY245H"], inStock: true },
  { sku: "60307173", name: "Фильтр воздушный (комплект)", system: "Фильтры", models: ["SY365H", "SY245H"], inStock: true },
  { sku: "60200375", name: "Фильтр гидравлический возвратный", system: "Фильтры", models: ["SY215C", "SY225C", "SY245H"], inStock: true },
  { sku: "A229900003", name: "Насос гидравлический основной", system: "Гидравлика", models: ["SY215C"], inStock: false },
  { sku: "60061325", name: "Гидроцилиндр стрелы (ремкомплект)", system: "Уплотнения", models: ["SY215C", "SY225C"], inStock: true },
  { sku: "60033560", name: "Каток опорный", system: "Ходовая", models: ["SY215C", "SY235C"], inStock: true },
  { sku: "60033561", name: "Каток поддерживающий", system: "Ходовая", models: ["SY215C", "SY235C"], inStock: true },
  { sku: "60032844", name: "Колесо направляющее (ленивец)", system: "Ходовая", models: ["SY365H"], inStock: true },
  { sku: "60140771", name: "Звёздочка ведущая", system: "Ходовая", models: ["SY245H", "SY305H"], inStock: false },
  { sku: "B220301000444", name: "Зуб ковша", system: "Рабочее оборудование", models: ["SY215C", "SY245H", "SY365H"], inStock: true },
  { sku: "B220301000445", name: "Коронка ковша боковая", system: "Рабочее оборудование", models: ["SY215C"], inStock: true },
  { sku: "8-98180452-0", name: "Форсунка топливная ISUZU", system: "Двигатель", models: ["SY215C", "SY155W"], inStock: true },
  { sku: "1-13650133-0", name: "Турбокомпрессор ISUZU 6HK1", system: "Двигатель", models: ["SY245H", "SY305H"], inStock: false },
  { sku: "60205428", name: "Стартер 24V", system: "Электрика", models: ["SY215C", "SY225C"], inStock: true },
  { sku: "60223512", name: "Контроллер (ECU) машины", system: "Электрика", models: ["SY215C"], inStock: false },
  { sku: "60010734", name: "Датчик давления гидравлики", system: "Электрика", models: ["SY215C", "SY245H"], inStock: true },
  { sku: "SKT90-BRK-01", name: "Колодки тормозные (комплект)", system: "Ходовая", models: ["SKT90S"], inStock: true },
  { sku: "60118442", name: "Уплотнение поворотного соединения", system: "Уплотнения", models: ["SY365H", "SY750H"], inStock: true },
  { sku: "SW956-FLT-K", name: "Комплект фильтров ТО-500", system: "Фильтры", models: ["SW956K"], inStock: true },
];

export type ServiceInterval = { hours: number; label: string; items: string[] };

export const SERVICE_INTERVALS: ServiceInterval[] = [
  { hours: 250, label: "ТО-1", items: ["Масло моторное", "Фильтр масляный", "Смазка шарниров"] },
  { hours: 500, label: "ТО-2", items: ["Масло моторное", "Фильтр масляный", "Фильтр топливный", "Смазка шарниров"] },
  { hours: 1000, label: "ТО-3", items: ["Масло моторное", "Фильтр масляный", "Фильтр топливный", "Фильтр воздушный", "Масло редуктора хода", "Смазка шарниров"] },
  { hours: 2000, label: "ТО-4", items: ["Масло моторное", "Фильтр масляный", "Фильтр топливный", "Фильтр воздушный", "Масло редуктора хода", "Масло гидравлическое", "Фильтр гидравлический", "Антифриз", "Смазка шарниров"] },
];

/** Returns the scheduled maintenance that applies at a given engine-hour reading. */
export function serviceForHours(hours: number): ServiceInterval | null {
  if (!Number.isFinite(hours) || hours < 250) return null;
  const rounded = Math.floor(hours / 250) * 250;
  // Pick the largest interval that divides the current 250-hour step.
  const match = [...SERVICE_INTERVALS].reverse().find((i) => rounded % i.hours === 0);
  return match ?? null;
}

export function searchParts(query: string, system: string): Part[] {
  const q = query.trim().toLowerCase();
  return PARTS.filter((p) => {
    if (system !== "Все" && p.system !== system) return false;
    if (!q) return true;
    return (
      p.sku.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.models.some((m) => m.toLowerCase().includes(q))
    );
  });
}

export function whatsappLink(text: string) {
  return `${CONTACTS.whatsapp}?text=${encodeURIComponent(text)}`;
}
