import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ATM_CACHE_KEY, czechPostcode, geocodeUrl, loadAtms } from "@/lib/atm/client";
import { normalizeOsm } from "@/lib/atm/osm";
import type { AtmDataset } from "@/lib/atm/types";

const dataset: AtmDataset = {
  atms: [normalizeOsm({ id: 1, lat: 50.08, lon: 14.42, tags: { amenity: "atm" } })],
  fetchedAt: "2026-11-20T12:00:00.000Z",
  attribution: "© přispěvatelé OpenStreetMap (ODbL)",
};

describe("ATM client", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.unstubAllGlobals());

  it("normalizes Czech postcodes with and without a space", () => {
    expect(czechPostcode("11000")).toBe("11000");
    expect(czechPostcode("110 00")).toBe("11000");
    expect(czechPostcode("Praha 1")).toBeNull();
  });

  it("uses the structured postcode parameter instead of a free-text query", () => {
    const url = new URL(geocodeUrl("602 00"));
    expect(url.searchParams.get("postalcode")).toBe("60200");
    expect(url.searchParams.get("q")).toBeNull();
  });

  it("keeps stale real data available when the external source is offline", async () => {
    localStorage.setItem(ATM_CACHE_KEY, JSON.stringify({ at: 1, data: dataset }));
    const fetchMock = vi.fn().mockRejectedValue(new Error("offline"));
    vi.stubGlobal("fetch", fetchMock);

    await expect(loadAtms()).resolves.toEqual(dataset);
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
