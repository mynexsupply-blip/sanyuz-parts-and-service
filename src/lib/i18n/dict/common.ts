import type { Dict } from "../core";

// Key: exact Russian text passed to t(). Values: Uzbek (Latin script) and English.
export const DICT_COMMON: Dict = {
  "Telegram-бот": { uz: "Telegram-bot", en: "Telegram bot" },
  "Telegram менеджера": { uz: "Menejer Telegrami", en: "Manager on Telegram" },
  "Открыть в Яндекс Картах": { uz: "Yandex Xaritalarda ochish", en: "Open in Yandex Maps" },
  "2-й проезд Алишера Навои, 22, Сергелийский район, Ташкент": {
    uz: "Alisher Navoiy 2-tor koʻchasi, 22, Sergeli tumani, Toshkent",
    en: "22, 2nd Alisher Navoi passage, Sergeli district, Tashkent",
  },
  "Наличие уточняйте у менеджера": { uz: "Mavjudligini menejerdan aniqlang", en: "Check availability with a manager" },
};
