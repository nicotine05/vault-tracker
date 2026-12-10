"use client";

import { useState } from "react";
import type { Pole } from "@/lib/domain/types";
import type { PoleFilters } from "@/lib/domain/poleInventory";
import {
  filterPoles,
  POLE_SORT_OPTIONS,
  sortPolesForDisplay,
  type PoleSortKey,
} from "@/lib/domain/poleInventory";
import PoleCondensedRow from "@/components/vault/poles/PoleCondensedRow";
import { fieldClassNameSm } from "@/lib/ui/componentStyles";

type PoleInventoryViewProps = {
  poles: Pole[];
  filters: PoleFilters;
  onViewDetails: (pole: Pole) => void;
};

export default function PoleInventoryView({
  poles,
  filters,
  onViewDetails,
}: PoleInventoryViewProps) {
  const [sortKey, setSortKey] = useState<PoleSortKey>("brand");
  const filteredPoles = sortPolesForDisplay(
    filterPoles(poles, filters),
    sortKey,
  );

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-end gap-2">
        <label className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
          Sort by
          <select
            value={sortKey}
            onChange={(event) =>
              setSortKey(event.target.value as PoleSortKey)
            }
            className={`${fieldClassNameSm} w-auto min-w-[7.5rem] py-1.5 text-xs font-semibold normal-case tracking-normal`}
            aria-label="Sort poles by"
          >
            {POLE_SORT_OPTIONS.map((option) => (
              <option key={option.key} value={option.key}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
        <div className="grid grid-cols-[minmax(0,1fr)_4rem_4rem_2.5rem] gap-2 border-b border-border/60 bg-surface-muted px-3 py-2 pl-4 text-[10px] font-semibold uppercase tracking-wide text-muted">
          <span>Pole</span>
          <span className="text-center">Len</span>
          <span className="text-center">Wt</span>
          <span className="text-right">Flex</span>
        </div>

        {filteredPoles.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-muted">
            No poles match your filters.
          </p>
        ) : (
          filteredPoles.map((pole) => (
            <PoleCondensedRow
              key={pole.id}
              pole={pole}
              onPress={onViewDetails}
            />
          ))
        )}
      </div>
    </div>
  );
}
