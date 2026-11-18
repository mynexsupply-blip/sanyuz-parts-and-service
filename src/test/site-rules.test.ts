import { describe, expect, it } from "vitest";

import { CATEGORIES, isOfficeOpen, pluralModels, searchParts, serviceForHours } from "@/lib/site-data";

describe("service calculator", () => {
  it("has no scheduled service below 250 hours", () => {
    expect(serviceForHours(100)).toBeNull();
  });
  it("picks TO-1 at 250 hours", () => {
    expect(serviceForHours(250)?.label).toBe("ТО-1");
  });
  it("picks TO-3 at 1000 hours", () => {
    expect(serviceForHours(1000)?.label).toBe("ТО-3");
  });
  it("picks TO-4 at 4000 hours", () => {
    expect(serviceForHours(4000)?.label).toBe("ТО-4");
  });
});

describe("parts search", () => {
  it("finds parts by machine model", () => {
    expect(searchParts("SKT90S", "Все").map((p) => p.sku)).toEqual(["SKT90-BRK-01"]);
  });
  it("filters by system", () => {
    expect(searchParts("", "Фильтры").every((p) => p.system === "Фильтры")).toBe(true);
  });
});

describe("model count wording", () => {
  it("says 1 модель", () => expect(pluralModels(1)).toBe("1 модель"));
  it("says 3 модели", () => expect(pluralModels(3)).toBe("3 модели"));
  it("says 19 моделей", () => expect(pluralModels(19)).toBe("19 моделей"));
  it("says 21 модель", () => expect(pluralModels(21)).toBe("21 модель"));
  it("says 12 моделей", () => expect(pluralModels(12)).toBe("12 моделей"));
});

describe("catalog", () => {
  it("lists 64 models across all machine types, like sanyuz.uz", () => {
    expect(CATEGORIES.reduce((sum, c) => sum + c.count, 0)).toBe(64);
  });
});

describe("office hours (Tashkent, Mon–Fri 09:00–18:00)", () => {
  it("is open on Wednesday at 10:00 Tashkent time", () => {
    expect(isOfficeOpen(new Date("2026-11-18T05:00:00Z"))).toBe(true);
  });
  it("is closed on Wednesday at 05:36 Tashkent time", () => {
    expect(isOfficeOpen(new Date("2026-11-18T00:36:00Z"))).toBe(false);
  });
  it("is closed at 18:00 Tashkent time", () => {
    expect(isOfficeOpen(new Date("2026-11-18T13:00:00Z"))).toBe(false);
  });
  it("is closed on Saturday at noon", () => {
    expect(isOfficeOpen(new Date("2026-11-21T07:00:00Z"))).toBe(false);
  });
});
