import { useEffect, useState } from "react";

import { PARTS, type Part } from "@/lib/site-data";

export type PartsCatalog = { parts: readonly Part[]; isReal: boolean; count: number };

const DEMO: PartsCatalog = { parts: PARTS, isReal: false, count: PARTS.length };

// Module-level cache: the file is fetched once per page load and shared by every caller.
let cached: PartsCatalog | null = null;
let pending: Promise<PartsCatalog> | null = null;

function loadCatalog(): Promise<PartsCatalog> {
  if (cached) return Promise.resolve(cached);
  pending ??= fetch("/data/parts.json")
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((json: { parts?: unknown }) => {
      const parts = Array.isArray(json.parts)
        ? (json.parts as Part[]).filter((p) => p && typeof p.sku === "string" && typeof p.name === "string")
        : [];
      cached = parts.length ? { parts, isReal: true, count: parts.length } : DEMO;
      return cached;
    })
    .catch(() => {
      cached = DEMO;
      return DEMO;
    });
  return pending;
}

/** Real catalog from /data/parts.json; starts as the demo list on server and client to keep hydration identical. */
export function usePartsCatalog(): PartsCatalog {
  const [catalog, setCatalog] = useState<PartsCatalog>(DEMO);
  useEffect(() => {
    let alive = true;
    void loadCatalog().then((c) => alive && setCatalog(c));
    return () => {
      alive = false;
    };
  }, []);
  return catalog;
}
