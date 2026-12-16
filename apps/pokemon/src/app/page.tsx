import { parsePageParam } from "@repo/ui/pagination";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getPokemonList } from "@/features/list/api/pokemon-list";
import { PokemonList } from "@/features/list/components/pokemon-list";
import { PokemonListSkeleton } from "@/features/list/components/pokemon-list-skeleton";
import { DEFAULT_POKEMON_LIST_LIMIT } from "@/features/list/constants";

async function PokemonListPage({ searchParams }: PageProps<"/">) {
  const page = parsePageParam((await searchParams).page);
  const list = await getPokemonList({ page });

  if (page > list.totalPages && list.totalPages > 0) {
    redirect(`/?page=${list.totalPages}`);
  }
  return (
    <PokemonList
      list={list}
      page={page}
      pageSize={DEFAULT_POKEMON_LIST_LIMIT}
    />
  );
}

export default function Home(props: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-360 px-6 sm:px-16">
      <Suspense fallback={<PokemonListSkeleton />}>
        <PokemonListPage {...props} />
      </Suspense>
    </main>
  );
}
