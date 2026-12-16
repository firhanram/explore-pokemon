import { UserRound } from "lucide-react";

export function CustomPokemonNotice() {
  return (
    <p className="flex flex-wrap items-center gap-2.5 text-sm text-text-secondary">
      <span className="inline-flex items-center gap-1 rounded-full border border-text-primary px-2 py-0.5 font-semibold text-text-primary text-xs">
        <UserRound aria-hidden className="size-3" />
        Custom
      </span>
      You created this entry. It's saved in your library, not in PokéAPI.
    </p>
  );
}
