import { PageHeader } from "@repo/ui/page-header";
import { Pagination } from "@repo/ui/pagination";
import { PokemonCard } from "@/features/list/components/pokemon-card";
import { PokemonGrid } from "@/features/list/components/pokemon-grid";
import type { PokemonListPage } from "@/features/list/types/pokemon-list";
import { formatCount } from "@/shared/utils/pokemon";

type PokemonListProps = {
  list: PokemonListPage;
  page: number;
  pageSize: number;
};

export function PokemonList({ list, page, pageSize }: PokemonListProps) {
  const { count, items, totalPages } = list;
  const firstShown = (page - 1) * pageSize + 1;
  const lastShown = firstShown + items.length - 1;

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
      </PokemonGrid>
      <footer className="flex flex-col items-center justify-between gap-3 pt-10 pb-18 sm:flex-row">
        <p className="text-sm text-text-secondary">
          Showing {formatCount(firstShown)}–{formatCount(lastShown)} of{" "}
          {formatCount(count)}
        </p>
        <Pagination page={page} totalPages={totalPages} pathname="/" />
      </footer>
    </>
  );
}
