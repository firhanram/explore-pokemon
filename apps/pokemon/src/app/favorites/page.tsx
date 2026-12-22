import { BackLink } from "@repo/ui/back-link";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { FavoritePokemonList } from "@/features/favorites/components/favorite-pokemon-list";
import { PokemonListSkeleton } from "@/features/list/components/pokemon-list-skeleton";
import { getFavoritePokemonList } from "@/shared/api/favorite-pokemon";

export const metadata: Metadata = {
  title: "Favorite Pokémon · Pokémon",
};

async function FavoritePokemonResults() {
  // The file changes at runtime, so the build must not prerender its contents.
  await connection();
  const favorites = await getFavoritePokemonList();
  return <FavoritePokemonList favorites={favorites} />;
}

export default function FavoritePokemonPage() {
  return (
    <main className="mx-auto flex w-full max-w-360 flex-col px-6 pt-8 sm:px-16">
      <BackLink href="/">All Pokémon</BackLink>
      <header className="flex flex-col gap-2 pt-6 pb-10">
        <h1 className="font-semibold text-2xl text-text-primary tracking-[-1px]">
          Favorite Pokémon
        </h1>
        <p className="text-base text-text-secondary">
          Pokémon you saved, newest first.
        </p>
      </header>
      <Suspense fallback={<PokemonListSkeleton count={5} />}>
        <FavoritePokemonResults />
      </Suspense>
    </main>
  );
}
