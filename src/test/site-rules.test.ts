import { describe, expect, it } from "vitest";

import {
  CATEGORIES,
  INDUSTRIES,
  filterMachines,
  isOfficeOpen,
  PARTS,
  PART_SYSTEMS,
  pluralModels,
  quickSearchParts,
  searchParts,
  serviceForHours,
  toggleCompare,
} from "@/lib/site-data";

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
  it("ignores case", () => {
    expect(searchParts("skt90-brk-01", "Все").map((p) => p.sku)).toEqual(["SKT90-BRK-01"]);
  });
  it("searches English name and applicability of the real catalog", () => {
    const list = [
      { sku: "10021812", name: "Масляный бак", nameEn: "Power Steering Oil Tank", system: "Гидравлика", applicability: "Универсальная (вся техника SANY)", inStock: true },
    ];
    expect(searchParts("steering", "Все", list)).toHaveLength(1);
    expect(searchParts("универсальная", "Все", list)).toHaveLength(1);
    expect(searchParts("steering", "Фильтры", list)).toHaveLength(0);
  });
  it("has Прочее as the last system", () => expect(PART_SYSTEMS.at(-1)).toBe("Прочее"));
  it("global search returns at most 8 parts", () => {
    expect(quickSearchParts("6", PARTS).length).toBeLessThanOrEqual(8);
    expect(quickSearchParts("", PARTS)).toEqual([]);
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

describe("machine finder", () => {
  it("power class 400+ kW keeps only machines of 400 kW and more", () => {
    expect(filterMachines({ kind: "all", power: "xl", query: "" }).map((m) => m.model)).toEqual(["SKT105E"]);
  });
  it("power class up to 100 kW lists the mini excavators and the tandem roller", () => {
    expect(filterMachines({ kind: "all", power: "s", query: "" }).map((m) => m.model)).toEqual([
      "SY16C",
      "SY35U",
      "SY50U",
      "STR130C",
    ]);
  });
  it("combines type and engine search", () => {
    expect(filterMachines({ kind: "excavators", power: "all", query: "cummins" }).map((m) => m.model)).toEqual(["SY750H"]);
  });
});

describe("model comparison", () => {
  it("adds a model", () => expect(toggleCompare(["SY215C"], "SY365H")).toEqual(["SY215C", "SY365H"]));
  it("removes a model that is already compared", () => expect(toggleCompare(["SY215C", "SY365H"], "SY215C")).toEqual(["SY365H"]));
  it("never holds more than 3 models", () =>
    expect(toggleCompare(["SY215C", "SY365H", "SY750H"], "SW956K")).toEqual(["SY215C", "SY365H", "SY750H"]));
});

describe("industries", () => {
  it("only point to machine types that exist in the catalog", () => {
    const slugs = new Set(CATEGORIES.map((c) => c.slug));
    expect(INDUSTRIES.flatMap((i) => i.kinds).every((k) => slugs.has(k))).toBe(true);
  });
});

describe("machine blueprint hotspots", () => {
  it("every hotspot opens at least one part from the catalog", async () => {
    const { PART_HOTSPOTS, partsForHotspot } = await import("@/lib/site-data");
    for (const h of PART_HOTSPOTS) expect(partsForHotspot(h.id).length).toBeGreaterThan(0);
  });
  it("engine node shows both engine parts and filters", async () => {
    const { partsForHotspot } = await import("@/lib/site-data");
    const systems = new Set(partsForHotspot("engine").map((p) => p.system));
    expect(systems).toEqual(new Set(["Двигатель", "Фильтры"]));
  });
});

describe("parts search URL", () => {
  const parse = async () => {
    const { Route } = await import("@/routes/parts");
    return Route.options.validateSearch as unknown as (s: Record<string, unknown>) => {
      q?: string | undefined;
      system?: string | undefined;
    };
  };

  it("opens a search for a bare numeric article from a shared link", async () => {
    expect((await parse())({ q: 60101257 }).q).toBe("60101257");
  });
  it("keeps a text query as is", async () => {
    expect((await parse())({ q: "фильтр" }).q).toBe("фильтр");
  });
  it("trims a query longer than 60 characters", async () => {
    expect((await parse())({ q: "x".repeat(80) }).q).toHaveLength(60);
  });
  it("drops an empty query", async () => {
    expect((await parse())({ q: "" }).q).toBeUndefined();
  });
});
