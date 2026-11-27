import { describe, expect, it } from "vitest";
import { applyFilters, DEFAULT_SEARCH_RADIUS_KM, EMPTY_FILTERS, RADIUS_OPTIONS, sortAtms } from "@/lib/atm/filters";
import { detectBank, normalizeOsm } from "@/lib/atm/osm";

const a = normalizeOsm({ id: 1, lat: 50.08, lon: 14.42, tags: { amenity: "atm", operator: "Česká spořitelna", cash_in: "yes", opening_hours: "24/7" } });
const b = normalizeOsm({ id: 2, lat: 49.19, lon: 16.6, tags: { amenity: "atm", brand: "ČSOB" } });

describe("atm filters", () => {
  it("detects banks", () => {
    expect(detectBank("Československá obchodní banka, a. s.")).toBe("csob");
    expect(detectBank("Moneta Bank")).toBe("moneta");
  });
  it("unknown deposit is not treated as confirmed", () => {
    expect(applyFilters([a, b], { ...EMPTY_FILTERS, cashIn: true }, null).map((x) => x.id)).toEqual(["osm-1"]);
  });
  it("filters 24/7 and distance", () => {
    expect(applyFilters([a, b], { ...EMPTY_FILTERS, nonstop: true }, null)).toHaveLength(1);
    expect(applyFilters([a, b], { ...EMPTY_FILTERS, maxDistanceKm: 10 }, { lat: 50.08, lon: 14.42 })).toHaveLength(1);
  });
  it("filters by bank", () => {
    expect(applyFilters([a, b], { ...EMPTY_FILTERS, banks: ["csob"] }, null)[0]?.id).toBe("osm-2");
  });
  it("offers exactly the requested radius choices", () => {
    expect(RADIUS_OPTIONS).toEqual([1, 3, 5, 10, 20, 50]);
  });
  it("uses 10 km as the default search radius", () => {
    expect(DEFAULT_SEARCH_RADIUS_KM).toBe(10);
  });
  it("sorts results from the nearest ATM without changing the input", () => {
    const origin = { lat: 50.08, lon: 14.42 };
    const input = [b, a];
    expect(sortAtms(input, origin, "distance").map((x) => x.id)).toEqual(["osm-1", "osm-2"]);
    expect(input.map((x) => x.id)).toEqual(["osm-2", "osm-1"]);
  });
  it("combines bank, confirmed deposit, nonstop and distance filters", () => {
    const matching = normalizeOsm({ id: 3, lat: 50.081, lon: 14.421, timestamp: "2026-11-01T10:00:00Z", tags: { amenity: "atm", brand: "ČSOB", cash_in: "yes", opening_hours: "24/7" } });
    const notNonstop = normalizeOsm({ id: 4, lat: 50.082, lon: 14.422, tags: { amenity: "atm", brand: "ČSOB", cash_in: "yes" } });
    const result = applyFilters([a, b, matching, notNonstop], { ...EMPTY_FILTERS, banks: ["csob"], cashIn: true, nonstop: true, maxDistanceKm: 10 }, { lat: 50.08, lon: 14.42 });
    expect(result.map((x) => x.id)).toEqual(["osm-3"]);
    expect(matching.updatedAt).toBe("2026-11-01T10:00:00Z");
  });
});
