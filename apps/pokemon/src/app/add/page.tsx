import { BackLink } from "@repo/ui/back-link";
import type { Metadata } from "next";
import { AddPokemonForm } from "@/features/add/components/add-pokemon-form";

export const metadata: Metadata = {
  title: "Add a Pokémon · Pokémon",
};

export default function AddPokemonPage() {
  return (
    <main className="mx-auto flex w-full max-w-360 flex-col px-6 pt-8 sm:px-16">
      <BackLink href="/">All Pokémon</BackLink>
      <header className="flex flex-col gap-2 pt-6 pb-10">
        <h1 className="font-semibold text-2xl text-text-primary tracking-[-1px]">
          Add a Pokémon
        </h1>
        <p className="text-base text-text-secondary">
          Set a name, types, abilities and base stats. It's saved to your
          library and marked as Custom.
        </p>
      </header>
      <AddPokemonForm />
    </main>
  );
}
