/**
 * Site translations. Russian source text is the key: components call t("Русский текст")
 * and the dictionaries in ./dict hold the Uzbek (Cyrillic) and English versions.
 * A missing entry falls back to Russian, so the page never shows a blank.
 */
export const LANGS = [
  { code: "ru", label: "RU", name: "Русский" },
  { code: "uz", label: "UZ", name: "Ўзбекча" },
  { code: "en", label: "EN", name: "English" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];
export type Dict = Record<string, { uz: string; en: string }>;

export const DEFAULT_LANG: Lang = "ru";
export const LANG_STORAGE_KEY = "sanyuz-lang";

export function isLang(v: unknown): v is Lang {
  return v === "ru" || v === "uz" || v === "en";
}

export type Vars = Record<string, string | number>;

function interpolate(text: string, vars?: Vars) {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

export function translate(dict: Dict, key: string, lang: Lang, vars?: Vars): string {
  if (lang === "ru") return interpolate(key, vars);
  const entry = dict[key];
  return interpolate(entry ? entry[lang] : key, vars);
}

/** Model count in each language: 21 модель / 21 ta model / 21 models. */
export function pluralModelsIn(n: number, lang: Lang) {
  if (lang === "en") return `${n} ${n === 1 ? "model" : "models"}`;
  if (lang === "uz") return `${n} ta model`;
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

export const HTML_LANG: Record<Lang, string> = { ru: "ru", uz: "uz-Cyrl", en: "en" };
