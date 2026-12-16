import { ItemCardSkeleton } from "@repo/ui/item-card";
import { Skeleton } from "@repo/ui/skeleton";
import { PokemonGrid } from "@/features/list/components/pokemon-grid";
import { DEFAULT_POKEMON_LIST_LIMIT } from "@/features/list/constants";

export function PokemonListDescriptionSkeleton() {
  return <Skeleton className="mt-2 h-3.5 w-95 max-w-full" />;
}

export function PokemonListSkeleton({
  count = DEFAULT_POKEMON_LIST_LIMIT,
}: {
  count?: number;
}) {
  return (
    <div role="status" aria-busy aria-label="Loading Pokémon">
      <PokemonGrid>
        {Array.from({ length: count }, (_, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: placeholders have no identity
          <li key={index}>
            <ItemCardSkeleton />
          </li>
        ))}
      </PokemonGrid>
    </div>
  );
}
