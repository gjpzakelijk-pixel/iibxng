import { COLLECTIONS, PRODUCTS, product } from "./catalog";
import type { Locale } from "./i18n";
/** Paden zonder taalprefix. Eén routetabel voor Next.js, sitemap en de losse demo. */
export const PAGES = {
  lab: { nl: "custom-lab", en: "custom-lab" }, about: { nl: "over-iibxng", en: "about-iibxng" }, gyms: { nl: "sportscholen", en: "gyms" }, team: { nl: "fight-team", en: "fight-team" },
  contact: { nl: "contact", en: "contact" }, service: { nl: "klantenservice", en: "customer-service" }, checkout: { nl: "afrekenen", en: "checkout" }, mine: { nl: "mijn-ontwerpen", en: "my-designs" },
} as const;
export type PageId = keyof typeof PAGES;
export type Route =
  | { k: "home" } | { k: "page"; id: PageId } | { k: "col"; id: string } | { k: "product"; id: string; v?: string }
  | { k: "order"; id: string } | { k: "sheet"; id: string } | { k: "404" };
export function parse(parts: string[], l: Locale): Route {
  const [a, b, c] = parts;
  if (!a) return { k: "home" };
  if (parts.length === 1) {
    const pg = (Object.keys(PAGES) as PageId[]).find((p) => PAGES[p][l] === a);
    if (pg) return { k: "page", id: pg };
    const col = COLLECTIONS.find((x) => x.slug[l] === a);
    if (col) return { k: "col", id: col.id };
  }
  if (a === "product" && b && parts.length <= 3) { const p = product(b); if (p && (!c || p.variants.some((v) => v.id === c))) return { k: "product", id: b, v: c }; }
  if (a === "order" && b && parts.length === 2) return { k: "order", id: b };
  if (a === "sheet" && b && parts.length === 2) return { k: "sheet", id: b };
  return { k: "404" };
}
export function path(r: Route, l: Locale): string[] {
  switch (r.k) {
    case "page": return [PAGES[r.id][l]];
    case "col": return [COLLECTIONS.find((c) => c.id === r.id)!.slug[l]];
    case "product": return ["product", r.id, ...(r.v ? [r.v] : [])];
    case "order": case "sheet": return [r.k, r.id];
    default: return [];
  }
}
export const publicRoutes = (): Route[] => [
  { k: "home" }, ...(["lab", "about", "gyms", "team", "contact", "service"] as PageId[]).map((id) => ({ k: "page" as const, id })),
  ...COLLECTIONS.map((c) => ({ k: "col" as const, id: c.id })), ...PRODUCTS.map((p) => ({ k: "product" as const, id: p.id })),
];
