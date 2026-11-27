import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { BANKS, bankLabel, type Atm } from "@/lib/atm/types";
import { distanceKm, formatDistance } from "@/lib/atm/client";
import { sortAtms, type AtmSort } from "@/lib/atm/filters";

interface Props {
  open: boolean;
  atms: Atm[];
  origin: { lat: number; lon: number } | null;
  onSelect: (atm: Atm) => void;
  onClose: () => void;
}

const PAGE_SIZE = 100;

export function AtmList({ open, atms, origin, onSelect, onClose }: Props) {
  const [sort, setSort] = useState<AtmSort>(origin ? "distance" : "bank");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [lastOpen, setLastOpen] = useState(open);
  if (open !== lastOpen) {
    setLastOpen(open);
    if (open) {
      setSort(origin ? "distance" : "bank");
      setLimit(PAGE_SIZE);
    }
  }

  const sorted = useMemo(() => sortAtms(atms, origin, sort), [atms, origin, sort]);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label="Seznam bankomatů">
      <button className="absolute inset-0 bg-overlay animate-in fade-in" aria-label="Zavřít" onClick={onClose} />
      <div className="sheet relative flex max-h-[88dvh] w-full flex-col sm:max-w-md animate-in slide-in-from-bottom-8">
        <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-2">
          <div>
            <h2 className="font-display text-lg font-semibold">Bankomaty v okolí</h2>
            <p className="text-xs text-muted-foreground">{atms.length.toLocaleString("cs-CZ")} výsledků</p>
          </div>
          <button onClick={onClose} className="icon-btn" aria-label="Zavřít"><X className="size-5" /></button>
        </div>
        <div className="flex items-center justify-between gap-3 border-b px-5 py-3">
          <label htmlFor="atm-sort" className="text-sm font-medium">Řadit</label>
          <select id="atm-sort" className="chip bg-card" value={sort}
            onChange={(e) => { setSort(e.target.value as AtmSort); setLimit(PAGE_SIZE); }}>
            <option value="distance" disabled={!origin}>Od nejbližšího</option>
            <option value="bank">Podle banky</option>
          </select>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-2">
          {sorted.length === 0 && <p className="p-4 text-center text-sm text-muted-foreground">Žádný bankomat neodpovídá filtrům.</p>}
          <ul className="divide-y">
            {sorted.slice(0, limit).map((atm) => {
              const color = BANKS.find((b) => b.id === atm.bank)?.color;
              return (
                <li key={atm.id}>
                  <button className="w-full rounded-lg px-2 py-3 text-left hover:bg-muted" onClick={() => onSelect(atm)}>
                    <span className="flex items-start gap-3">
                      <span className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ background: color }} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-medium text-muted-foreground">{bankLabel(atm.bank)}</span>
                        <span className="block truncate text-sm font-semibold">{atm.operatorName ?? "Bankomat"}</span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">{atm.address ?? "Adresa není uvedena"}</span>
                        <span className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
                          {atm.cashOut !== "no" && <span className="pill">Výběr</span>}
                          {atm.cashIn === "yes" && <span className="pill">Vklad</span>}
                          {atm.coinsIn === "yes" && <span className="pill">Mince</span>}
                        </span>
                      </span>
                      {origin && sort === "distance" && (
                        <span className="shrink-0 text-xs font-semibold text-primary">{formatDistance(distanceKm(origin, atm))}</span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {limit < sorted.length && (
            <button className="btn-ghost my-3 w-full" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
              Zobrazit dalších {Math.min(PAGE_SIZE, sorted.length - limit)}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
