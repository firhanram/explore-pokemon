"use client";

import { Button } from "@repo/ui/button";
import { PageHeader } from "@repo/ui/page-header";
import { PokemonCard } from "@/features/list/components/pokemon-card";
import { PokemonGrid } from "@/features/list/components/pokemon-grid";
import { PokemonListGridSkeleton } from "@/features/list/components/pokemon-list-skeleton";
import { usePokemonListQuery } from "@/features/list/hooks/queries/use-pokemon-list-query";
import { formatCount } from "@/shared/utils/pokemon";

export function PokemonList() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = usePokemonListQuery();

  const { count, items } = data;

  return (
    <>
      <PageHeader
        title="Pokémon"
        description={
          <p className="text-base text-text-secondary">
            {formatCount(count)} Pokémon.
          </p>
        }
      />
      <PokemonGrid>
        {items.map((pokemon) => (
          <li key={pokemon.id}>
            <PokemonCard pokemon={pokemon} />
          </li>
        ))}
        {isFetchingNextPage && <PokemonListGridSkeleton />}
      </PokemonGrid>
      <footer className="flex flex-col items-center gap-3 pt-12 pb-18">
        {isFetchNextPageError && (
          <p role="alert" className="text-danger text-sm">
            Couldn't load more Pokémon. Check your connection and try again.
          </p>
        )}
        {hasNextPage && (
          <Button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
            {isFetchingNextPage
              ? "Loading…"
              : isFetchNextPageError
                ? "Try again"
                : "Load more"}
          </Button>
        )}
        <p className="text-text-tertiary text-xs">
          Showing {formatCount(items.length)} of {formatCount(count)}
        </p>
      </footer>
    </>
  );
}
