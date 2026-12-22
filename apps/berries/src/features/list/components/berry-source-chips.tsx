import { FilterChip } from "@repo/ui/filter-chip";
import { getPageHref } from "@repo/ui/pagination";
import { BERRY_SEARCH_PARAM } from "@/features/list/utils/berry-search";
import {
  BERRY_SOURCE_PARAM,
  type BerrySource,
  toBerrySourceParam,
} from "@/features/list/utils/berry-source";

const sources: { value: BerrySource; label: string }[] = [
  { value: "original", label: "Original" },
  { value: "custom", label: "Custom" },
];

/** Switching source keeps the search and goes back to page 1. */
export function BerrySourceChips({
  source = "original",
  query = "",
}: {
  source?: BerrySource;
  query?: string;
}) {
  return (
    <nav aria-label="Filter by source" className="-mt-2 flex gap-2 pb-8">
      {sources.map(({ value, label }) => (
        <FilterChip
          key={value}
          active={value === source}
          href={getPageHref("/", 1, {
            [BERRY_SEARCH_PARAM]: query,
            [BERRY_SOURCE_PARAM]: toBerrySourceParam(value),
          })}
        >
          {label}
        </FilterChip>
      ))}
    </nav>
  );
}
