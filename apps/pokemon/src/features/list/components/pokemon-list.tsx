import { buttonClassName } from "@repo/ui/button";
import { ErrorState } from "@repo/ui/error-state";
import { getPageHref, Pagination } from "@repo/ui/pagination";
import { Plus, SearchX, UserRound, X } from "lucide-react";
import Link from "next/link";
import type { PokemonListPage } from "@/features/list/types/pokemon-list";
import { POKEMON_SEARCH_PARAM } from "@/features/list/utils/pokemon-search";
import {
  POKEMON_SOURCE_PARAM,
  type PokemonSource,
  toPokemonSourceParam,
} from "@/features/list/utils/pokemon-source";
import { PokemonCard } from "@/shared/components/pokemon-card";
import { PokemonGrid } from "@/shared/components/pokemon-grid";
import { formatCount } from "@/shared/utils/pokemon";

function describeList(count: number, query: string, source: PokemonSource) {
  if (query) {
    return `${formatCount(count)} ${count === 1 ? "match" : "matches"} for “${query}”.`;
  }
  if (source === "custom") {
    return `${formatCount(count)} Pokémon you created.`;
  }
  return `${formatCount(count)} Pokémon. Search by name.`;
}

export function PokemonListDescription({
  count,
  query,
  source,
}: {
  count: number;
  query: string;
  source: PokemonSource;
}) {
  return (
    <p className="text-base text-text-secondary">
      {describeList(count, query, source)}
    </p>
  );
}

type PokemonListProps = {
  list: PokemonListPage;
  page: number;
  pageSize: number;
  query: string;
  source: PokemonSource;
  favoriteKeys: ReadonlySet<string>;
};

export function PokemonList({
  list,
  page,
  pageSize,
  query,
  source,
  favoriteKeys,
}: PokemonListProps) {
  const { count, items, totalPages } = list;
  const sourceParams = { [POKEMON_SOURCE_PARAM]: toPokemonSourceParam(source) };

  if (items.length === 0 && source === "custom" && !query) {
    return (
      <ErrorState
        className="mb-30"
        icon={<UserRound />}
        title="No custom Pokémon yet"
        description="Pokémon you add are saved to your library and show up here."
        action={
          <Link href="/add" className={buttonClassName()}>
            <Plus aria-hidden />
            Add Pokémon
          </Link>
        }
      />
    );
  }

  if (items.length === 0) {
    return (
      <ErrorState
        className="mb-30"
        icon={<SearchX />}
        title={query ? `No Pokémon match “${query}”` : "No Pokémon found"}
        description={query ? "Check the spelling and try again." : undefined}
        action={
          query ? (
            <Link
              href={getPageHref("/", 1, sourceParams)}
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
          <li key={pokemon.key}>
            <PokemonCard
              pokemon={pokemon}
              isFavorite={favoriteKeys.has(pokemon.key)}
            />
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
          params={{ [POKEMON_SEARCH_PARAM]: query, ...sourceParams }}
        />
      </footer>
    </>
  );
}
