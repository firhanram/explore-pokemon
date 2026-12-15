import { createQueryClient } from "@repo/query/client";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { PokemonList } from "@/features/list/components/pokemon-list";
import { pokemonListQueryOptions } from "@/features/list/hooks/queries/use-pokemon-list-query";

export default async function Home() {
  const queryClient = createQueryClient();
  // A failed prefetch is not dehydrated, so the client retries and shows the error state.
  await queryClient.prefetchInfiniteQuery(pokemonListQueryOptions());

  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 sm:px-16">
      <HydrationBoundary state={dehydrate(queryClient)}>
        <PokemonList />
      </HydrationBoundary>
    </main>
  );
}
