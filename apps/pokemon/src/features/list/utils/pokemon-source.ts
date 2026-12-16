export const POKEMON_SOURCE_PARAM = "source";

export type PokemonSource = "all" | "custom";

/** Anything but "custom" lists everything, so a hand-edited URL still works. */
export function parsePokemonSourceParam(
  value: string | string[] | undefined,
): PokemonSource {
  return (Array.isArray(value) ? value[0] : value) === "custom"
    ? "custom"
    : "all";
}

/** "all" is the default, so it stays out of the URL. */
export function toPokemonSourceParam(source: PokemonSource) {
  return source === "custom" ? source : undefined;
}
