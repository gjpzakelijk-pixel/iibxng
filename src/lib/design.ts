/** Ontwerpmodel van het Custom Lab: één bron voor 3D, prijs, winkelwagen en productiebon. */
export const PARTS = ["top", "thumb", "palm", "wrist", "cuff", "piping", "stitch", "laces", "strap", "lining"] as const;
export type Part = (typeof PARTS)[number];
export const FINISHES = ["matte", "gloss", "metallic"] as const;
export type Finish = (typeof FINISHES)[number];
export const ZONES = ["hand", "wrist", "thumb"] as const;
export type Zone = (typeof ZONES)[number];
export const FONTS = ["Anton", "Alfa Slab One", "Inter Variable", "Pinyon Script"] as const;
export const OUNCES = [8, 10, 12, 14, 16, 18] as const;
/** Breedte van de drukzone in cm (benaderd op basis van het demomodel). */
export const ZONE_CM: Record<Zone, number> = { hand: 9.2, wrist: 7.4, thumb: 2.5 };
/** Onderdelen waarvoor een leerafwerking zin heeft. */
export const LEATHER: Part[] = ["top", "thumb", "palm", "wrist", "cuff", "strap"];

export type El = {
  id: string; zone: Zone; kind: "logo" | "text" | "flag" | "image" | "patch";
  x: number; y: number; scale: number; rot: number; color: string;
  text?: string; font?: string; flag?: string;
  image?: { name: string; w: number; h: number; vector: boolean; src?: string };
};
export type Design = {
  v: 1; name: string; oz: number; closure: "lace" | "velcro"; material: "leather" | "microfiber";
  parts: Record<Part, { hex: string; finish: Finish }>; els: El[]; notes: string;
};

const uid = () => Math.random().toString(36).slice(2, 9);
export const newEl = (kind: El["kind"], zone: Zone, over: Partial<El> = {}): El => ({
  id: uid(), zone, kind, x: 0, y: 0, scale: kind === "text" ? 0.8 : 0.6, rot: 0, color: "#ffffff", ...over,
});

type P = Partial<Record<Part, string>>;
const mk = (name: string, base: string, finish: Finish, p: P, logo: string, patch = true): Design => ({
  v: 1, name, oz: 14, closure: "lace", material: "leather", notes: "",
  parts: Object.fromEntries(PARTS.map((k) => [k, {
    hex: p[k] ?? (k === "lining" ? "#121212" : k === "laces" ? "#eeece6" : base),
    finish: LEATHER.includes(k) ? finish : "matte",
  }])) as Design["parts"],
  els: [
    newEl("logo", "hand", { color: logo, scale: 0.62 }),
    ...(patch ? [newEl("patch", "wrist", { scale: 0.78, y: 0.04, color: "#c9c9c9" })] : []),
  ],
});
export const TEMPLATES: Record<string, () => Design> = {
  gold: () => mk("Mountain Gold", "#c98a16", "metallic", { piping: "#eeece6", stitch: "#c98a16", palm: "#c98a16" }, "#ffffff"),
  red: () => mk("Red Corner", "#b80f18", "gloss", { piping: "#121212", stitch: "#eeece6" }, "#ffffff"),
  white: () => mk("White Out", "#eeece6", "gloss", { piping: "#eeece6", stitch: "#9b9d9f" }, "#0b0b0b"),
  grey: () => mk("Ring Grey", "#4a4f54", "matte", { piping: "#f4747c", stitch: "#f4747c", laces: "#f4747c", lining: "#f4747c" }, "#f4747c"),
  black: () => mk("Night Shift", "#121212", "matte", { piping: "#e6458c", stitch: "#e6458c", thumb: "#e6458c" }, "#e6458c"),
  green: () => mk("Rotterdam Green", "#0c7a45", "gloss", { piping: "#eeece6", palm: "#eeece6", stitch: "#eeece6" }, "#eeece6"),
};

/** Demopalet. De fabrikant moet namen, codes en leverbaarheid nog bevestigen. */
export const PALETTE: { code: string; nl: string; en: string; hex: string; metallic?: boolean }[] = [
  { code: "D-01", nl: "Zwart", en: "Black", hex: "#121212" }, { code: "D-02", nl: "Antraciet", en: "Anthracite", hex: "#4a4f54" },
  { code: "D-03", nl: "Grijs", en: "Grey", hex: "#9b9d9f" }, { code: "D-04", nl: "Wit", en: "White", hex: "#eeece6" },
  { code: "D-05", nl: "Beige", en: "Beige", hex: "#e2cf98" }, { code: "D-06", nl: "Bruin", en: "Brown", hex: "#6b3f22" },
  { code: "D-07", nl: "Rood", en: "Red", hex: "#b80f18" }, { code: "D-08", nl: "Koraal", en: "Coral", hex: "#f4747c" },
  { code: "D-09", nl: "Roze", en: "Pink", hex: "#e6458c" }, { code: "D-10", nl: "Oranje", en: "Orange", hex: "#f06a12" },
  { code: "D-11", nl: "Geel", en: "Yellow", hex: "#f4c414" }, { code: "D-12", nl: "Groen", en: "Green", hex: "#0c7a45" },
  { code: "D-13", nl: "Lichtblauw", en: "Light blue", hex: "#8cc4dc" }, { code: "D-14", nl: "Blauw", en: "Blue", hex: "#1746b8" },
  { code: "D-15", nl: "Marine", en: "Navy", hex: "#101f42" }, { code: "D-16", nl: "Paars", en: "Purple", hex: "#5a2a91" },
  { code: "M-01", nl: "Goud metallic", en: "Gold metallic", hex: "#c98a16", metallic: true },
  { code: "M-02", nl: "Zilver metallic", en: "Silver metallic", hex: "#b4b8bd", metallic: true },
  { code: "M-03", nl: "Roze metallic", en: "Pink metallic", hex: "#d9689c", metallic: true },
  { code: "M-04", nl: "Blauw metallic", en: "Blue metallic", hex: "#1f5fae", metallic: true },
];

// ---------- kleur
export const hexOk = (h: string) => /^#[0-9a-f]{6}$/i.test(h);
export const toRgb = (h: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
export const toHex = (r: number, g: number, b: number) =>
  "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
export function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  const M = Math.max(r, g, b), m = Math.min(r, g, b), c = M - m;
  const h = !c ? 0 : M === r ? ((g - b) / c + 6) % 6 : M === g ? (b - r) / c + 2 : (r - g) / c + 4;
  return [h * 60, M ? c / M : 0, M / 255];
}
export function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const f = (n: number) => { const k = (n + h / 60) % 6; return 255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))); };
  return [f(5), f(3), f(1)];
}
function lab(hex: string) {
  const [r, g, b] = toRgb(hex).map((v) => { v /= 255; return v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92; });
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
export function nearest(hex: string) {
  const a = lab(hex);
  return PALETTE.filter((p) => !p.metallic || p.hex === hex).map((p) => { const b = lab(p.hex); return { ...p, dE: Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) }; })
    .sort((x, y) => x.dE - y.dE)[0];
}
export const producible = (hex: string) => PALETTE.some((p) => p.hex === hex.toLowerCase());

// ---------- prijs (centen). VOORBEELDTARIEVEN: door IIBXNG vast te stellen.
export const RATES = { base: 12995, microfiber: -1000, metallicPart: 400, text: 750, flag: 600, image: 1200, extraLogo: 500, velcro: 0 };
export type Line = { key: string; n: number; cents: number };
export function priceLines(d: Design): Line[] {
  const c = (k: El["kind"]) => d.els.filter((e) => e.kind === k).length;
  const met = LEATHER.filter((p) => d.parts[p].finish === "metallic" && (p !== "strap" || d.closure === "velcro")).length;
  return [
    { key: "base", n: 1, cents: RATES.base },
    { key: "microfiber", n: d.material === "microfiber" ? 1 : 0, cents: RATES.microfiber },
    { key: "metallicPart", n: met, cents: met * RATES.metallicPart },
    { key: "extraLogo", n: Math.max(0, c("logo") - 1), cents: Math.max(0, c("logo") - 1) * RATES.extraLogo },
    { key: "text", n: c("text"), cents: c("text") * RATES.text },
    { key: "flag", n: c("flag"), cents: c("flag") * RATES.flag },
    { key: "image", n: c("image"), cents: c("image") * RATES.image },
  ].filter((l) => l.n > 0);
}
export const price = (d: Design) => priceLines(d).reduce((s, l) => s + l.cents, 0);

// ---------- controle
export const dpi = (e: El) => !e.image || e.image.vector ? Infinity : Math.round(e.image.w / ((e.scale * ZONE_CM[e.zone]) / 2.54));
export type Issue = { level: "block" | "warn"; key: "dpi" | "dpiLow" | "outside" | "color" | "missing" | "emptyText"; ref: string };
export function check(d: Design): Issue[] {
  const out: Issue[] = [];
  for (const e of d.els) {
    const ref = e.text || e.image?.name || e.flag || e.kind;
    if (e.kind === "text" && !e.text?.trim()) out.push({ level: "block", key: "emptyText", ref: e.zone });
    if (e.kind === "image" && !e.image?.src) out.push({ level: "block", key: "missing", ref });
    if (dpi(e) < 150) out.push({ level: "block", key: "dpi", ref });
    else if (dpi(e) < 300) out.push({ level: "warn", key: "dpiLow", ref });
    if (Math.abs(e.x) + e.scale * 0.3 > 0.52 || Math.abs(e.y) + e.scale * 0.2 > 0.52) out.push({ level: "warn", key: "outside", ref });
  }
  for (const p of visibleParts(d)) if (!producible(d.parts[p].hex)) out.push({ level: "warn", key: "color", ref: p });
  return out;
}
export const visibleParts = (d: Design) => PARTS.filter((p) => (d.closure === "lace" ? p !== "strap" : p !== "laces"));

// ---------- delen. Uploads gaan bewust niet mee in de code.
export function encode(d: Design) {
  const lean = { ...d, els: d.els.map((e) => (e.image ? { ...e, image: { ...e.image, src: undefined } } : e)) };
  const b = new TextEncoder().encode(JSON.stringify(lean));
  return btoa(Array.from(b, (c) => String.fromCharCode(c)).join("")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function decode(code: string): Design | null {
  try {
    const s = atob(code.trim().replace(/-/g, "+").replace(/_/g, "/"));
    return sanitize(JSON.parse(new TextDecoder().decode(Uint8Array.from(s, (c) => c.charCodeAt(0)))));
  } catch { return null; }
}
const num = (v: unknown, lo: number, hi: number, d: number) => (typeof v === "number" && isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
const pick = <T,>(v: unknown, list: readonly T[], d: T) => (list.includes(v as T) ? (v as T) : d);
/** Vertrouw nooit een ontwerp van buiten: alles wordt begrensd en gecontroleerd. */
export function sanitize(raw: unknown): Design | null {
  const r = raw as Design;
  if (!r || r.v !== 1 || typeof r.parts !== "object" || !Array.isArray(r.els)) return null;
  const base = TEMPLATES.black();
  return {
    v: 1, name: String(r.name ?? "").slice(0, 40), oz: pick(r.oz, OUNCES, 14), closure: pick(r.closure, ["lace", "velcro"] as const, "lace"),
    material: pick(r.material, ["leather", "microfiber"] as const, "leather"), notes: String(r.notes ?? "").slice(0, 500),
    parts: Object.fromEntries(PARTS.map((p) => {
      const q = r.parts?.[p];
      return [p, { hex: q && hexOk(q.hex) ? q.hex.toLowerCase() : base.parts[p].hex, finish: pick(q?.finish, FINISHES, "matte") }];
    })) as Design["parts"],
    els: r.els.slice(0, 12).map((e) => ({
      id: uid(), zone: pick(e.zone, ZONES, "hand"), kind: pick(e.kind, ["logo", "text", "flag", "image", "patch"] as const, "logo"),
      x: num(e.x, -0.5, 0.5, 0), y: num(e.y, -0.5, 0.5, 0), scale: num(e.scale, 0.1, 1.2, 0.5), rot: num(e.rot, -180, 180, 0),
      color: hexOk(e.color) ? e.color : "#ffffff", text: e.text ? String(e.text).slice(0, 24) : undefined,
      font: pick(e.font, FONTS as readonly string[], FONTS[0]), flag: /^[a-z]{2}$/.test(e.flag ?? "") ? e.flag : undefined,
      image: e.image ? {
        name: String(e.image.name).slice(0, 80), w: num(e.image.w, 1, 2e4, 1), h: num(e.image.h, 1, 2e4, 1), vector: !!e.image.vector,
        src: /^data:image\/(png|jpeg);base64,/.test(e.image.src ?? "") ? e.image.src : undefined,
      } : undefined,
    })),
  };
}
