export const POKEMON_SOURCE_PARAM = "source";

export type PokemonSource = "original" | "custom";

/** Anything but "custom" means original, so a hand-edited URL still works. */
export function parsePokemonSourceParam(
  value: string | string[] | undefined,
): PokemonSource {
  return (Array.isArray(value) ? value[0] : value) === "custom"
    ? "custom"
    : "original";
}

/** "original" is the default, so it stays out of the URL. */
export function toPokemonSourceParam(source: PokemonSource) {
  return source === "custom" ? source : undefined;
}
