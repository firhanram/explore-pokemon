import type { Metadata } from "next";
import { Suspense } from "react";
import { getPokemonDetail } from "@/features/detail/api/pokemon-detail";
import { PokemonDetail } from "@/features/detail/components/pokemon-detail";
import { PokemonDetailSkeleton } from "@/features/detail/components/pokemon-detail-skeleton";
import { PokemonNotFound } from "@/features/detail/components/pokemon-not-found";
import { formatPokemonName } from "@/shared/utils/pokemon";

type Props = {
  params: Promise<{ name: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  return { title: `${formatPokemonName(decodeURIComponent(name))} · Pokémon` };
}

async function PokemonDetailContent({ params }: Props) {
  const { name } = await params;
  const pokemon = await getPokemonDetail(name);

  if (!pokemon) {
    return <PokemonNotFound name={name} />;
  }
  return (
    <PokemonDetail
      pokemon={pokemon}
      eyebrow={
        <span className="font-mono text-sm text-text-tertiary">
          {pokemon.dexNumber}
        </span>
      }
    />
  );
}

export default function PokemonDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<PokemonDetailSkeleton />}>
      <PokemonDetailContent params={params} />
    </Suspense>
  );
}
