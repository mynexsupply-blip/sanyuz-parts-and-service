import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { DEFAULT_LANG, HTML_LANG, LANG_STORAGE_KEY, isLang, pluralModelsIn, translate, type Lang, type Vars } from "./core";
import { DICT } from "./dict";

type I18n = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (ru: string, vars?: Vars) => string;
  plural: (n: number) => string;
};

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  // Server and first client render use Russian; the saved choice applies after hydration.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (isLang(saved)) setLangState(saved);
    } catch {
      /* storage blocked */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* storage blocked */
    }
  }, []);

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: (ru, vars) => translate(DICT, ru, lang, vars),
      plural: (n) => pluralModelsIn(n, lang),
    }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

const FALLBACK: I18n = {
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (ru, vars) => translate(DICT, ru, DEFAULT_LANG, vars),
  plural: (n) => pluralModelsIn(n, DEFAULT_LANG),
};

/** const { t, lang } = useT(); then t("Русский текст") or t("Привет, {name}", { name }). */
export function useT(): I18n {
  return useContext(I18nContext) ?? FALLBACK;
}
