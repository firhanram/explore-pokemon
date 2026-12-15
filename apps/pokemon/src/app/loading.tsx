import { PokemonListSkeleton } from "@/features/list/components/pokemon-list-skeleton";

export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 sm:px-16">
      <PokemonListSkeleton />
    </main>
  );
}
