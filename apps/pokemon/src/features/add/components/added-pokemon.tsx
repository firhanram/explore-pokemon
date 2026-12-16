import { Alert } from "@repo/ui/alert";
import { CircleCheck } from "lucide-react";
import type { NewPokemon } from "@/features/add/types/add-pokemon";

export function AddedPokemon({ pokemon }: { pokemon: NewPokemon }) {
  return (
    <Alert
      role="status"
      icon={<CircleCheck aria-hidden className="text-success" />}
      title={`${pokemon.name} passed every check`}
    >
      {pokemon.types.join(" / ")} · base stat total {pokemon.totalStats}. It
      isn't saved anywhere yet, so it won't show up in the list.
    </Alert>
  );
}
