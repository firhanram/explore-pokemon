import { createQueryClient } from "@repo/query/client";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PokemonNotFoundError } from "@/features/detail/api/pokemon-detail";
import { PokemonDetail } from "@/features/detail/components/pokemon-detail";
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
  const options = pokemonDetailQueryOptions(name);
  await queryClient.prefetchQuery(options);

  if (
    queryClient.getQueryState(options.queryKey)?.error instanceof
    PokemonNotFoundError
  ) {
    notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PokemonDetail name={name} />
    </HydrationBoundary>
  );
}
