import { buttonClassName } from "@repo/ui/button";
import { PageHeader } from "@repo/ui/page-header";
import { getPageHref, parsePageParam } from "@repo/ui/pagination";
import { Plus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getPokemonList } from "@/features/list/api/pokemon-list";
import {
  PokemonList,
  PokemonListDescription,
} from "@/features/list/components/pokemon-list";
import {
  PokemonListDescriptionSkeleton,
  PokemonListSkeleton,
} from "@/features/list/components/pokemon-list-skeleton";
import {
  PokemonSearch,
  PokemonSearchFallback,
} from "@/features/list/components/pokemon-search";
import { DEFAULT_POKEMON_LIST_LIMIT } from "@/features/list/constants";
import {
  POKEMON_SEARCH_PARAM,
  parsePokemonSearchParam,
} from "@/features/list/utils/pokemon-search";

async function readListParams(searchParams: PageProps<"/">["searchParams"]) {
  const params = await searchParams;
  return {
    page: parsePageParam(params.page),
    query: parsePokemonSearchParam(params[POKEMON_SEARCH_PARAM]),
  };
}

async function PokemonListCount({ searchParams }: PageProps<"/">) {
  const { page, query } = await readListParams(searchParams);
  const { count } = await getPokemonList({ page, query });
  return <PokemonListDescription count={count} query={query} />;
}

async function PokemonListResults({ searchParams }: PageProps<"/">) {
  const { page, query } = await readListParams(searchParams);
  const list = await getPokemonList({ page, query });

  if (page > list.totalPages && list.totalPages > 0) {
    redirect(
      getPageHref("/", list.totalPages, { [POKEMON_SEARCH_PARAM]: query }),
    );
  }
  return (
    <PokemonList
      list={list}
      page={page}
      pageSize={DEFAULT_POKEMON_LIST_LIMIT}
      query={query}
    />
  );
}

export default function Home(props: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-360 px-6 sm:px-16">
      <PageHeader
        title="Pokémon"
        description={
          <Suspense fallback={<PokemonListDescriptionSkeleton />}>
            <PokemonListCount {...props} />
          </Suspense>
        }
        actions={
          <>
            <Suspense fallback={<PokemonSearchFallback />}>
              <PokemonSearch />
            </Suspense>
            <Link href="/add" className={`${buttonClassName()} shrink-0`}>
              <Plus aria-hidden />
              Add Pokémon
            </Link>
          </>
        }
      />
      <Suspense fallback={<PokemonListSkeleton />}>
        <PokemonListResults {...props} />
      </Suspense>
    </main>
  );
}
