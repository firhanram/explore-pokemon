import { BackLink } from "@repo/ui/back-link";
import type { ReactNode } from "react";

export default function PokemonDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-col px-6 pt-8 sm:px-16">
      <BackLink href="/">All Pokémon</BackLink>
      {children}
    </main>
  );
}
