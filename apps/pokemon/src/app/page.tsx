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
import { PokemonSourceChips } from "@/features/list/components/pokemon-source-chips";
import { DEFAULT_POKEMON_LIST_LIMIT } from "@/features/list/constants";
import {
  POKEMON_SEARCH_PARAM,
  parsePokemonSearchParam,
} from "@/features/list/utils/pokemon-search";
import {
  POKEMON_SOURCE_PARAM,
  parsePokemonSourceParam,
  toPokemonSourceParam,
} from "@/features/list/utils/pokemon-source";

async function readListParams(searchParams: PageProps<"/">["searchParams"]) {
  const params = await searchParams;
  return {
    page: parsePageParam(params.page),
    query: parsePokemonSearchParam(params[POKEMON_SEARCH_PARAM]),
    source: parsePokemonSourceParam(params[POKEMON_SOURCE_PARAM]),
  };
}

async function PokemonListCount({ searchParams }: PageProps<"/">) {
  const { page, query, source } = await readListParams(searchParams);
  const { count } = await getPokemonList({ page, query, source });
  return <PokemonListDescription count={count} query={query} source={source} />;
}

async function PokemonListSourceChips({ searchParams }: PageProps<"/">) {
  const { query, source } = await readListParams(searchParams);
  return <PokemonSourceChips source={source} query={query} />;
}

async function PokemonListResults({ searchParams }: PageProps<"/">) {
  const { page, query, source } = await readListParams(searchParams);
  const list = await getPokemonList({ page, query, source });

  if (page > list.totalPages && list.totalPages > 0) {
    redirect(
      getPageHref("/", list.totalPages, {
        [POKEMON_SEARCH_PARAM]: query,
        [POKEMON_SOURCE_PARAM]: toPokemonSourceParam(source),
      }),
    );
  }
  return (
    <PokemonList
      list={list}
      page={page}
      pageSize={DEFAULT_POKEMON_LIST_LIMIT}
      query={query}
      source={source}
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
      <Suspense fallback={<PokemonSourceChips />}>
        <PokemonListSourceChips {...props} />
      </Suspense>
      <Suspense fallback={<PokemonListSkeleton />}>
        <PokemonListResults {...props} />
      </Suspense>
    </main>
  );
}
