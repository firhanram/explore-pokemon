import { createQueryClient } from "@repo/query/client";
import { CacheFirstHydrationBoundary } from "@repo/query/hydration-boundary";
import { dehydrate } from "@tanstack/react-query";
import type { Metadata } from "next";
import { Suspense } from "react";
import { PokemonDetail } from "@/features/detail/components/pokemon-detail";
import { PokemonDetailSkeleton } from "@/features/detail/components/pokemon-detail-skeleton";
import { pokemonDetailQueryOptions } from "@/features/detail/hooks/queries/use-pokemon-detail-query";
import { formatPokemonName } from "@/shared/utils/pokemon";

type Props = {
  params: Promise<{ name: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  return { title: `${formatPokemonName(decodeURIComponent(name))} · Pokémon` };
}

export default async function PokemonDetailPage({ params }: Props) {
  const { name } = await params;
  const queryClient = createQueryClient();
  void queryClient.prefetchQuery(pokemonDetailQueryOptions(name));

  return (
    <CacheFirstHydrationBoundary state={dehydrate(queryClient)}>
      <Suspense fallback={<PokemonDetailSkeleton />}>
        <PokemonDetail name={name} />
      </Suspense>
    </CacheFirstHydrationBoundary>
  );
}
