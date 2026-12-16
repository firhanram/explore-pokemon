import { Alert } from "@repo/ui/alert";
import { CircleCheck } from "lucide-react";
import Link from "next/link";
import type { NewPokemon } from "@/features/add/types/add-pokemon";
import { getCustomPokemonHref } from "@/shared/utils/pokemon";

export function AddedPokemon({ pokemon }: { pokemon: NewPokemon }) {
  return (
    <Alert
      role="status"
      icon={<CircleCheck aria-hidden className="text-success" />}
      title={`${pokemon.name} was added to your library`}
    >
      {pokemon.types.join(" / ")} · base stat total {pokemon.totalStats}.{" "}
      <Link
        href={getCustomPokemonHref(pokemon.slug)}
        className="font-medium text-text-primary underline underline-offset-2"
      >
        View {pokemon.name}
      </Link>
    </Alert>
  );
}
