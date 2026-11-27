import { describe, expect, it } from "vitest";
import { applyFilters, EMPTY_FILTERS } from "@/lib/atm/filters";
import { normalizeOsm } from "@/lib/atm/osm";
import { DEFAULT_VIEW, CZECH_MAP_BOUNDS } from "@/lib/atm/types";

describe("map view and search reset", () => {
  it("defines default Czech Republic view correctly", () => {
    expect(DEFAULT_VIEW.lat).toBe(49.8);
    expect(DEFAULT_VIEW.lon).toBe(15.4);
    expect(DEFAULT_VIEW.zoom).toBe(6.4);
  });

  it("bounds contain Czech Republic extreme points with room for border navigation", () => {
    const [[minLon, minLat], [maxLon, maxLat]] = CZECH_MAP_BOUNDS;

    // Extreme points of Czechia:
    // West: Krásná u Aše (~12.09° E, 50.22° N)
    // East: Bukovec (~18.86° E, 49.55° N)
    // South: Vyšší Brod (~14.32° E, 48.55° N)
    // North: Severní u Lobendavy (~14.32° E, 51.06° N)
    const points = [
      { name: "West (Aš)", lon: 12.09, lat: 50.22 },
      { name: "East (Bukovec)", lon: 18.86, lat: 49.55 },
      { name: "South (Vyšší Brod)", lon: 14.32, lat: 48.55 },
      { name: "North (Severní)", lon: 14.32, lat: 51.06 },
    ];

    for (const pt of points) {
      expect(pt.lon).toBeGreaterThan(minLon);
      expect(pt.lon).toBeLessThan(maxLon);
      expect(pt.lat).toBeGreaterThan(minLat);
      expect(pt.lat).toBeLessThan(maxLat);
    }
  });

  it("clearing origin resets distance calculations and restores full ATM visibility", () => {
    const prague = normalizeOsm({ id: 101, lat: 50.08, lon: 14.42, tags: { amenity: "atm", operator: "Česká spořitelna" } });
    const brno = normalizeOsm({ id: 102, lat: 49.19, lon: 16.6, tags: { amenity: "atm", operator: "ČSOB" } });
    const ostrava = normalizeOsm({ id: 103, lat: 49.83, lon: 18.29, tags: { amenity: "atm", operator: "Komerční banka" } });
    const atms = [prague, brno, ostrava];

    const distanceFilter = { ...EMPTY_FILTERS, maxDistanceKm: 15 };
    const searchOrigin = { lat: 50.08, lon: 14.42 }; // Prague

    // With active search origin, only nearby ATM is returned
    const filteredNearby = applyFilters(atms, distanceFilter, searchOrigin);
    expect(filteredNearby).toHaveLength(1);
    expect(filteredNearby[0]?.id).toBe("osm-101");

    // When user resets search (origin cleared to null and maxDistanceKm reset)
    const resetFilters = { ...distanceFilter, maxDistanceKm: null };
    const resetVisible = applyFilters(atms, resetFilters, null);
    expect(resetVisible).toHaveLength(3);
  });
});

