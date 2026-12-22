import { FilterChip } from "@repo/ui/filter-chip";
import { getPageHref } from "@repo/ui/pagination";
import { POKEMON_SEARCH_PARAM } from "@/features/list/utils/pokemon-search";
import {
  POKEMON_SOURCE_PARAM,
  type PokemonSource,
  toPokemonSourceParam,
} from "@/features/list/utils/pokemon-source";

const sources: { value: PokemonSource; label: string }[] = [
  { value: "original", label: "Original" },
  { value: "custom", label: "Custom" },
];

/** Switching source keeps the search and goes back to page 1. */
export function PokemonSourceChips({
  source = "original",
  query = "",
}: {
  source?: PokemonSource;
  query?: string;
}) {
  return (
    <nav aria-label="Filter by source" className="-mt-2 flex gap-2 pb-8">
      {sources.map(({ value, label }) => (
        <FilterChip
          key={value}
          active={value === source}
          href={getPageHref("/", 1, {
            [POKEMON_SEARCH_PARAM]: query,
            [POKEMON_SOURCE_PARAM]: toPokemonSourceParam(value),
          })}
        >
          {label}
        </FilterChip>
      ))}
    </nav>
  );
}
