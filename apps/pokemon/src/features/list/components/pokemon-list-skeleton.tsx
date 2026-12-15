import { ItemCardSkeleton } from "@repo/ui/item-card";
import { PageHeader } from "@repo/ui/page-header";
import { Skeleton } from "@repo/ui/skeleton";
import { DEFAULT_POKEMON_LIST_LIMIT } from "@/features/list/api/pokemon-list";
import { PokemonGrid } from "@/features/list/components/pokemon-grid";

export function PokemonListGridSkeleton({
  count = DEFAULT_POKEMON_LIST_LIMIT,
}: {
  count?: number;
}) {
  return Array.from({ length: count }, (_, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: placeholders have no identity
    <li key={index}>
      <ItemCardSkeleton />
    </li>
  ));
}

export function PokemonListSkeleton() {
  return (
    <div role="status" aria-busy aria-label="Loading Pokémon">
      <PageHeader
        title="Pokémon"
        description={<Skeleton className="mt-2 h-3.5 w-95 max-w-full" />}
      />
      <PokemonGrid>
        <PokemonListGridSkeleton />
      </PokemonGrid>
    </div>
  );
}
