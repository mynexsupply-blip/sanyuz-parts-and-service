export const CONTACTS = {
  phone: "+998 93 007 33 18",
  phoneHref: "tel:+998930073318",
  whatsapp: "https://wa.me/998930073318",
  telegram: "https://t.me/ВАШ_USERNAME",
  telegramBot: "https://t.me/SanyuzBot",
  yandexMap: "https://yandex.ru/maps/org/sany_automobile_manufacturing_central_asia/193502273419/",
  address: "2-й проезд Алишера Навои, 22, Сергелийский район, Ташкент",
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

export const TRUST_STATS = [
  { value: "15k+", label: "довольных клиентов" },
  { value: "4 500+", label: "позиций на складе" },
  { value: "99.8%", label: "точность подбора" },
  { value: "24 ч", label: "среднее время ответа" },
];

export type MachineKind =
  | "excavators"
  | "dump-trucks"
  | "loaders"
  | "cranes"
  | "tractors"
  | "graders"
  | "rollers"
  | "pavers"
  | "concrete-pumps"
  | "piling-rigs"
  | "plants"
  | "tower-cranes"
  | "crawler-cranes"
  | "reach-stackers"
  | "backhoe-loaders"
  | "roadheaders"
  | "hammers";

export type MachineCategory = {
  slug: MachineKind;
  name: string;
  count: number;
  summary: string;
};

// Same types and model counts as the current sanyuz.uz catalog (64 models in total).
export const CATEGORIES: MachineCategory[] = [
  { slug: "excavators", name: "Экскаваторы", count: 19, summary: "От мини 1.75 т на стеснённых площадках до карьерных 125 т" },
  { slug: "dump-trucks", name: "Самосвалы", count: 2, summary: "Шахтные и карьерные 60–105 т для перевозки породы" },
  { slug: "loaders", name: "Погрузчики", count: 3, summary: "Фронтальные 4–5 т, ковши до 4 м³" },
  { slug: "cranes", name: "Автокраны", count: 3, summary: "25–45 т, стрела до 45 м, момент до 1600 кН·м" },
  { slug: "tractors", name: "Седельные тягачи", count: 1, summary: "Перевозка техники и грузов до 40 т" },
  { slug: "graders", name: "Автогрейдеры", count: 3, summary: "15.6–18 т, отвал 4.27 м — профилирование дорог" },
  { slug: "rollers", name: "Дорожные катки", count: 6, summary: "Грунтовые, тандемные и пневмоколёсные 3–20 т" },
  { slug: "pavers", name: "Асфальтоукладчики", count: 2, summary: "450–900 т/ч, ширина укладки до 9.2 м" },
  { slug: "concrete-pumps", name: "Бетононасосы", count: 10, summary: "Прицепные и автомобильные 60–80 м³/ч, стрелы до 64 м" },
  { slug: "piling-rigs", name: "Буровые установки", count: 6, summary: "Сваи диаметром 1.1–2.5 м, бурение до 100 м" },
  { slug: "plants", name: "Бетонные и асфальтовые заводы", count: 4, summary: "Бетонные 60 м³/ч и асфальтобетонные 100–130 т/ч" },
  { slug: "tower-cranes", name: "Башенные краны", count: 1, summary: "8 т, стрела до 60 м — высотное строительство" },
  { slug: "crawler-cranes", name: "Гусеничные краны", count: 1, summary: "135 т, стрела до 76 м — тяжёлый монтаж" },
  { slug: "reach-stackers", name: "Ричстакеры", count: 1, summary: "45 т для обработки контейнеров" },
  { slug: "backhoe-loaders", name: "Экскаваторы-погрузчики", count: 1, summary: "9.2 т: ковш погрузчика 1.0 м³ и экскаватора 0.2 м³" },
  { slug: "roadheaders", name: "Проходческие комбайны", count: 1, summary: "120 т для проведения горных выработок" },
];

export const HAMMERS = {
  slug: "hammers" as const,
  name: "Гидромолоты и адаптеры",
  summary: "Гидромолоты SH-серии и быстросъёмные адаптеры для экскаваторов SANY.",
};

/** Russian plural for a model count: 1 модель, 3 модели, 19 моделей, 21 модель. */
export function pluralModels(n: number) {
  const m10 = n % 10;
  const m100 = n % 100;
  const word =
    m10 === 1 && m100 !== 11
      ? "модель"
      : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)
        ? "модели"
        : "моделей";
  return `${n} ${word}`;
}

export type Machine = {
  model: string;
  category: MachineKind;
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
  nameEn?: string;
  system: string;
  applicability?: string;
  models?: string[];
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
  "Прочее",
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

/** Case-insensitive search over sku, name, English name, applicability and models, plus a system filter. */
export function searchParts(query: string, system: string, list: readonly Part[] = PARTS): Part[] {
  const q = query.trim().toLowerCase();
  return list.filter((p) => {
    if (system !== "Все" && p.system !== system) return false;
    if (!q) return true;
    return (
      p.sku.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      (p.nameEn?.toLowerCase().includes(q) ?? false) ||
      (p.applicability?.toLowerCase().includes(q) ?? false) ||
      (p.models?.some((m) => m.toLowerCase().includes(q)) ?? false)
    );
  });
}

/** Global search: up to `limit` parts matching by sku or name (Russian or English). */
export function quickSearchParts(query: string, list: readonly Part[], limit = 8): Part[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const out: Part[] = [];
  for (const p of list) {
    if (p.sku.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || (p.nameEn?.toLowerCase().includes(q) ?? false)) {
      out.push(p);
      if (out.length >= limit) break;
    }
  }
  return out;
}

export const PARTS_PAGE_LIMIT = 50;

export function whatsappLink(text: string) {
  return `${CONTACTS.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Tashkent is UTC+5 all year. Office hours: Mon–Fri 09:00–18:00. */
export function isOfficeOpen(date: Date): boolean {
  const t = new Date(date.getTime() + 5 * 3_600_000);
  const day = t.getUTCDay();
  const hour = t.getUTCHours();
  return day >= 1 && day <= 5 && hour >= 9 && hour < 18;
}

// Home page: popular models shown in the model spotlight (must exist in MACHINES).
export const SPOTLIGHT_MODELS = ["SY215C", "SY365H", "SY750H", "SW956K", "STC450", "SKT105E"] as const;

// Home page: example walk-through of picking a part by serial number.
export const FINDER_DEMO = [
  { step: "Бренд", value: "SANY" },
  { step: "Модель", value: "SY215C" },
  { step: "Серийный номер", value: "SY021C•••••" },
  { step: "Система", value: "Гидравлика" },
  { step: "Узел", value: "Фильтр возвратный" },
] as const;
export const FINDER_RESULT_SKU = "60200375";

export const PROCESS = [
  { title: "Заявка", text: "Пишете в WhatsApp, звоните или оставляете заявку: артикул, модель или фото шильдика." },
  { title: "Подбор за 15 минут", text: "Сверяем деталь по каталогу SANY и серийному номеру именно вашей машины." },
  { title: "Счёт и резерв", text: "Фиксируем цену и резервируем позицию на складе в Ташкенте." },
  { title: "Отгрузка", text: "Самовывоз в день оплаты или доставка по всему Узбекистану." },
];

export const SLOGANS = [
  "Оригинальные запчасти",
  "Склад в Ташкенте",
  "Гарантия",
  "Отгрузка день в день",
  "Сервис на объекте",
  "Прямые поставки SANY",
];

// Home page: solutions by industry, like Volvo CE / Cat / Komatsu. Machine types must exist in CATEGORIES.
export type Industry = { slug: string; name: string; text: string; kinds: MachineKind[] };
export const INDUSTRIES: Industry[] = [
  {
    slug: "mining",
    name: "Карьеры и горная добыча",
    text: "Карьерные экскаваторы, самосвалы до 105 т и проходческие комбайны для работы 24/7.",
    kinds: ["excavators", "dump-trucks", "loaders", "roadheaders"],
  },
  {
    slug: "roads",
    name: "Дорожное строительство",
    text: "Полный дорожный комплекс: от профилирования грунта до укладки и уплотнения асфальта.",
    kinds: ["graders", "rollers", "pavers", "plants"],
  },
  {
    slug: "building",
    name: "Гражданское строительство",
    text: "Бетононасосы, башенные и автокраны, буровые установки для фундаментов и высоток.",
    kinds: ["concrete-pumps", "tower-cranes", "cranes", "piling-rigs"],
  },
  {
    slug: "logistics",
    name: "Порты и логистика",
    text: "Ричстакеры для контейнеров, тягачи и тяжёлые краны для перевалки и монтажа.",
    kinds: ["reach-stackers", "tractors", "crawler-cranes", "loaders"],
  },
];

// Machines page: power classes for the model finder (kW, lower bound inclusive, upper exclusive).
export const POWER_CLASSES = [
  { id: "all", label: "Любая мощность", min: 0, max: Infinity },
  { id: "s", label: "до 100 кВт", min: 0, max: 100 },
  { id: "m", label: "100–200 кВт", min: 100, max: 200 },
  { id: "l", label: "200–400 кВт", min: 200, max: 400 },
  { id: "xl", label: "400+ кВт", min: 400, max: Infinity },
] as const;
export type PowerClassId = (typeof POWER_CLASSES)[number]["id"];

export const MAX_COMPARE = 3;

export function filterMachines(opts: { kind: MachineKind | "all"; power: PowerClassId; query: string }): Machine[] {
  const cls = POWER_CLASSES.find((c) => c.id === opts.power) ?? POWER_CLASSES[0];
  const q = opts.query.trim().toLowerCase();
  return MACHINES.filter((m) => {
    if (opts.kind !== "all" && m.category !== opts.kind) return false;
    const kw = parseFloat(m.power);
    if (kw < cls.min || kw >= cls.max) return false;
    if (!q) return true;
    return (
      m.model.toLowerCase().includes(q) ||
      m.engine.toLowerCase().includes(q) ||
      m.note.toLowerCase().includes(q)
    );
  });
}

/** Adds or removes a model from the comparison list; keeps at most MAX_COMPARE models. */
export function toggleCompare(list: string[], model: string): string[] {
  if (list.includes(model)) return list.filter((m) => m !== model);
  if (list.length >= MAX_COMPARE) return list;
  return [...list, model];
}

// Home showcase, numbered panels in the style of Liebherr's hero.
export const SHOWCASE = [
  {
    id: "machines",
    eyebrow: "Техника",
    title: "Новая техника SANY",
    text: "Экскаваторы, самосвалы, погрузчики, краны и дорожная техника — 64 модели под ваши задачи.",
    cta: "Смотреть каталог",
  },
  {
    id: "parts",
    eyebrow: "Запчасти",
    title: "Оригинальные запчасти",
    text: "Фильтры, гидравлика, ходовая, уплотнения. Подбор по артикулу, модели или серийному номеру.",
    cta: "Найти деталь",
  },
  {
    id: "service",
    eyebrow: "Сервис",
    title: "Сервис и ремонт",
    text: "ТО по регламенту завода, диагностика, ремонт в сервисе или на вашем объекте.",
    cta: "Записаться на сервис",
  },
  {
    id: "mining",
    eyebrow: "Отрасли",
    title: "Решения для карьеров",
    text: "Карьерные экскаваторы, самосвалы и погрузчики — комплект машин и сервис одним договором.",
    cta: "Подобрать технику",
  },
] as const;

export type PartSystem = (typeof PART_SYSTEMS)[number];

export type PartHotspot = {
  id: string;
  label: string;
  systems: PartSystem[];
  /** Position on the 640×360 image coordinate plane. */
  x: number;
  y: number;
  text: string;
};

// Image-aligned machine nodes; each opens matching part systems.
export const PART_HOTSPOTS: PartHotspot[] = [
  { id: "engine", label: "Двигатель и фильтры", systems: ["Двигатель", "Фильтры"], x: 100, y: 190, text: "Форсунки, турбокомпрессоры, фильтры масла, топлива и воздуха для ТО по регламенту." },
  { id: "electrics", label: "Кабина и электрика", systems: ["Электрика"], x: 245, y: 170, text: "Стартеры, датчики, контроллеры и проводка — диагностика ошибок по коду." },
  { id: "hydraulics", label: "Гидравлика", systems: ["Гидравлика"], x: 325, y: 100, text: "Основные насосы, гидроцилиндры и распределители для стрелы, рукояти и ковша." },
  { id: "seals", label: "Уплотнения", systems: ["Уплотнения"], x: 550, y: 160, text: "Ремкомплекты гидроцилиндров и поворотного соединения — без течей и простоев." },
  { id: "tools", label: "Ковш и зубья", systems: ["Рабочее оборудование"], x: 565, y: 275, text: "Зубья, коронки и адаптеры ковша — износ по графику, а не в разгар смены." },
  { id: "undercarriage", label: "Ходовая часть", systems: ["Ходовая"], x: 220, y: 285, text: "Опорные и поддерживающие катки, ленивцы, звёздочки и тормозные колодки." },
];

export function partsForHotspot(id: string): Part[] {
  const spot = PART_HOTSPOTS.find((h) => h.id === id);
  if (!spot) return [];
  return PARTS.filter((p) => (spot.systems as string[]).includes(p.system));
}
