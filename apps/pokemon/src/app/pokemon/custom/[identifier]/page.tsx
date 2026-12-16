import type { Metadata } from "next";
import { Suspense } from "react";
import { getCustomPokemonDetail } from "@/features/detail/api/custom-pokemon-detail";
import { CustomPokemonNotice } from "@/features/detail/components/custom-pokemon-notice";
import { PokemonDetail } from "@/features/detail/components/pokemon-detail";
import { PokemonDetailSkeleton } from "@/features/detail/components/pokemon-detail-skeleton";
import { PokemonNotFound } from "@/features/detail/components/pokemon-not-found";

type Props = {
  params: Promise<{ identifier: string }>;
};

async function readIdentifier(params: Props["params"]) {
  const { identifier } = await params;
  try {
    return decodeURIComponent(identifier);
  } catch {
    return identifier;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pokemon = await getCustomPokemonDetail(await readIdentifier(params));
  return { title: `${pokemon?.name ?? "Pokémon not found"} · Pokémon` };
}

async function CustomPokemonDetailContent({ params }: Props) {
  const identifier = await readIdentifier(params);
  const pokemon = await getCustomPokemonDetail(identifier);

  if (!pokemon) {
    return <PokemonNotFound name={identifier} />;
  }
  return <PokemonDetail pokemon={pokemon} eyebrow={<CustomPokemonNotice />} />;
}

export default function CustomPokemonDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<PokemonDetailSkeleton />}>
      <CustomPokemonDetailContent params={params} />
    </Suspense>
  );
}
