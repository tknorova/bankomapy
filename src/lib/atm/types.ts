/** Tri-state value: "unknown" means the data source does not say. Never treat unknown as yes. */
export type Tri = "yes" | "no" | "unknown";

export type BankId =
  | "cs"
  | "csob"
  | "kb"
  | "moneta"
  | "airbank"
  | "rb"
  | "fio"
  | "unicredit"
  | "mbank"
  | "euronet"
  | "other";

export interface Atm {
  id: string;
  lat: number;
  lon: number;
  bank: BankId;
  /** Raw operator/brand name as recorded by the source. */
  operatorName: string | null;
  address: string | null;
  cashOut: Tri;
  cashIn: Tri;
  coinsIn: Tri;
  contactless: Tri;
  wheelchair: Tri;
  openingHours: string | null;
  source: "osm";
  sourceUrl: string;
  /** Last source-record update; null when the source does not provide it. */
  updatedAt: string | null;
}

export interface AtmDataset {
  atms: Atm[];
  fetchedAt: string;
  attribution: string;
}

export const BANKS: { id: BankId; label: string; color: string }[] = [
  { id: "cs", label: "Česká spořitelna", color: "#1f6fd1" },
  { id: "csob", label: "ČSOB", color: "#0b2f6b" },
  { id: "kb", label: "Komerční banka", color: "#d61e2b" },
  { id: "moneta", label: "MONETA Money Bank", color: "#e65c00" },
  { id: "airbank", label: "Air Bank", color: "#3aa335" },
  { id: "rb", label: "Raiffeisenbank", color: "#c9a800" },
  { id: "fio", label: "Fio banka", color: "#1a8fbf" },
  { id: "unicredit", label: "UniCredit Bank", color: "#a3121d" },
  { id: "mbank", label: "mBank", color: "#c4007a" },
  { id: "euronet", label: "Euronet", color: "#4b5563" },
  { id: "other", label: "Ostatní banky", color: "#8a8f98" },
];

export const bankLabel = (id: BankId) => BANKS.find((b) => b.id === id)?.label ?? "Ostatní";

/** Default map view centered on the Czech Republic */
export const DEFAULT_VIEW = {
  lat: 49.8,
  lon: 15.4,
  zoom: 6.4,
} as const;

/**
 * Geographic bounding box [SW, NE] (lon, lat) restricting excessive map movement
 * outside the Czech Republic while maintaining normal zoom and navigation near borders.
 */
export const CZECH_MAP_BOUNDS: [[number, number], [number, number]] = [
  [5.0, 43.0],
  [26.0, 56.5],
];

