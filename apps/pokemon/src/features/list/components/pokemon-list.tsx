import { buttonClassName } from "@repo/ui/button";
import { ErrorState } from "@repo/ui/error-state";
import { Pagination } from "@repo/ui/pagination";
import { SearchX, X } from "lucide-react";
import Link from "next/link";
import { PokemonCard } from "@/features/list/components/pokemon-card";
import { PokemonGrid } from "@/features/list/components/pokemon-grid";
import type { PokemonListPage } from "@/features/list/types/pokemon-list";
import { POKEMON_SEARCH_PARAM } from "@/features/list/utils/pokemon-search";
import { formatCount } from "@/shared/utils/pokemon";

export function PokemonListDescription({
  count,
  query,
}: {
  count: number;
  query: string;
}) {
  return (
    <p className="text-base text-text-secondary">
      {query
        ? `${formatCount(count)} ${count === 1 ? "match" : "matches"} for “${query}”.`
        : `${formatCount(count)} Pokémon. Search by name or number.`}
    </p>
  );
}

type PokemonListProps = {
  list: PokemonListPage;
  page: number;
  pageSize: number;
  query: string;
};

export function PokemonList({ list, page, pageSize, query }: PokemonListProps) {
  const { count, items, totalPages } = list;

  if (items.length === 0) {
    return (
      <ErrorState
        className="mb-30"
        icon={<SearchX />}
        title={query ? `No Pokémon match “${query}”` : "No Pokémon found"}
        description={
          query ? "Check the spelling, or search by number instead." : undefined
        }
        action={
          query ? (
            <Link
              href="/"
              scroll={false}
              className={buttonClassName("secondary")}
            >
              <X aria-hidden />
              Clear search
            </Link>
          ) : undefined
        }
      />
    );
  }

  const firstShown = (page - 1) * pageSize + 1;
  const lastShown = firstShown + items.length - 1;

  return (
    <>
      <PokemonGrid>
        {items.map((pokemon) => (
          <li key={pokemon.id}>
            <PokemonCard pokemon={pokemon} />
          </li>
        ))}
      </PokemonGrid>
      <footer className="flex flex-col items-center justify-between gap-3 pt-10 pb-18 sm:flex-row">
        <p className="text-sm text-text-secondary">
          Showing {formatCount(firstShown)}–{formatCount(lastShown)} of{" "}
          {formatCount(count)}
        </p>
        <Pagination
          page={page}
          totalPages={totalPages}
          pathname="/"
          params={{ [POKEMON_SEARCH_PARAM]: query }}
        />
      </footer>
    </>
  );
}
