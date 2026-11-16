import { describe, expect, it } from "vitest";

import { searchParts, serviceForHours } from "@/lib/site-data";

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
