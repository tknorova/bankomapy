import type { Atm, AtmDataset } from "./types";

export const ATM_CACHE_KEY = "bankomaty-cache-v2";
const LEGACY_CACHE_KEY = "bankomaty-cache-v1";
const TTL = 1000 * 60 * 60 * 12;

type CacheEntry = { at: number; data: AtmDataset };

function readCache(): CacheEntry | null {
  for (const key of [ATM_CACHE_KEY, LEGACY_CACHE_KEY]) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const cached = JSON.parse(raw) as CacheEntry;
      if (cached.at && cached.data.atms?.length) return cached;
    } catch {
      /* Ignore an invalid entry and try the older cache. */
    }
  }
  return null;
}

/** Loads all ATMs once; fresh data is cached for 12 h and stale data survives outages. */
export async function loadAtms(): Promise<AtmDataset> {
  const cached = readCache();
  if (cached && Date.now() - cached.at < TTL) return cached.data;

  try {
    const res = await fetch("/api/public/atms");
    if (!res.ok) throw new Error("Nepodařilo se načíst data o bankomatech.");
    const data = (await res.json()) as AtmDataset;
    if (!data.atms?.length) throw new Error("Zdroj nevrátil žádné bankomaty.");
    try {
      localStorage.setItem(ATM_CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
    } catch {
      /* Storage quota does not prevent use of the freshly loaded data. */
    }
    return data;
  } catch (error) {
    if (cached) return cached.data;
    throw error instanceof Error ? error : new Error("Nepodařilo se načíst data o bankomatech.");
  }
}

export interface Place {
  name: string;
  lat: number;
  lon: number;
}

/** Returns a compact Czech postcode for both "11000" and "110 00", otherwise null. */
export function czechPostcode(query: string): string | null {
  const match = query.trim().match(/^(\d{3})\s?(\d{2})$/);
  return match ? `${match[1]}${match[2]}` : null;
}

export function geocodeUrl(query: string): string {
  const params = new URLSearchParams({
    format: "jsonv2",
    countrycodes: "cz",
    limit: "5",
    "accept-language": "cs",
  });
  const postcode = czechPostcode(query);
  // Structured postcode search avoids Nominatim interpreting "60 200" as two words.
  if (postcode) params.set("postalcode", postcode);
  else params.set("q", query);
  return `https://nominatim.openstreetmap.org/search?${params.toString()}`;
}

/** Nominatim geocoding — called only on explicit search submit (usage policy: ≤1 req/s). */
export async function geocode(query: string): Promise<Place[]> {
  const res = await fetch(geocodeUrl(query));
  if (!res.ok) throw new Error("Vyhledávání se nezdařilo.");
  const json = (await res.json()) as { display_name: string; lat: string; lon: string }[];
  return json.map((r) => ({ name: r.display_name, lat: +r.lat, lon: +r.lon }));
}

export function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lon - a.lon) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

export function formatDistance(km: number) {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(km < 10 ? 1 : 0).replace(".", ",")} km`;
}

export type { Atm };
