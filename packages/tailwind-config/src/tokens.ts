/**
 * Token names that UI code selects at runtime (a Pokémon's type, a berry's
 * flavor). Tailwind can't see class names built from data, so use these CSS
 * variable references in `style` instead, e.g.
 *   <span style={{ backgroundColor: pokemonTypeColor.fire }} />
 * Values live in theme.css; this file only names them.
 */

export const pokemonTypes = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
] as const;
export type PokemonType = (typeof pokemonTypes)[number];

export const pokemonTypeColor: Record<PokemonType, string> = {
  normal: "var(--color-type-normal)",
  fire: "var(--color-type-fire)",
  water: "var(--color-type-water)",
  electric: "var(--color-type-electric)",
  grass: "var(--color-type-grass)",
  ice: "var(--color-type-ice)",
  fighting: "var(--color-type-fighting)",
  poison: "var(--color-type-poison)",
  ground: "var(--color-type-ground)",
  flying: "var(--color-type-flying)",
  psychic: "var(--color-type-psychic)",
  bug: "var(--color-type-bug)",
  rock: "var(--color-type-rock)",
  ghost: "var(--color-type-ghost)",
  dragon: "var(--color-type-dragon)",
  dark: "var(--color-type-dark)",
  steel: "var(--color-type-steel)",
  fairy: "var(--color-type-fairy)",
};

export const berryFlavors = [
  "spicy",
  "dry",
  "sweet",
  "bitter",
  "sour",
] as const;
export type BerryFlavor = (typeof berryFlavors)[number];

export const berryFlavorColor: Record<BerryFlavor, string> = {
  spicy: "var(--color-flavor-spicy)",
  dry: "var(--color-flavor-dry)",
  sweet: "var(--color-flavor-sweet)",
  bitter: "var(--color-flavor-bitter)",
  sour: "var(--color-flavor-sour)",
};
