import { createQueryClient } from "@repo/query/client";
import { CacheFirstHydrationBoundary } from "@repo/query/hydration-boundary";
import { dehydrate } from "@tanstack/react-query";
import { Suspense } from "react";
import { PokemonList } from "@/features/list/components/pokemon-list";
import { PokemonListSkeleton } from "@/features/list/components/pokemon-list-skeleton";
import { pokemonListQueryOptions } from "@/features/list/hooks/queries/use-pokemon-list-query";

export default function Home() {
  const queryClient = createQueryClient();
  // Not awaited, and no loading.tsx: either would show a loading screen even when the browser has the data cached.
  void queryClient.prefetchInfiniteQuery(pokemonListQueryOptions());

  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 sm:px-16">
      <CacheFirstHydrationBoundary state={dehydrate(queryClient)}>
        <Suspense fallback={<PokemonListSkeleton />}>
          <PokemonList />
        </Suspense>
      </CacheFirstHydrationBoundary>
    </main>
  );
}
