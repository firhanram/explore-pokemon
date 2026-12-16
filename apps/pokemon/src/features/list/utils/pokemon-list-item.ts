import type { CustomPokemon } from "@/shared/types/custom-pokemon";
import type { NamedApiResource } from "@/shared/types/pokeapi";
import {
  formatDexNumber,
  formatPokemonName,
  getCustomPokemonHref,
  getPokemonArtworkUrl,
  getPokemonHref,
  getPokemonId,
} from "@/shared/utils/pokemon";

export type PokemonListItem = {
  key: string;
  name: string;
  /** The dex number, or "Custom" for a Pokémon the user added. */
  label: string;
  artworkUrl: string | null;
  href: string;
};

export function toPokemonListItem({
  name,
  url,
}: NamedApiResource): PokemonListItem {
  const id = getPokemonId(url);
  return {
    key: `pokeapi-${id}`,
    name: formatPokemonName(name),
    label: formatDexNumber(id),
    artworkUrl: getPokemonArtworkUrl(id),
    href: getPokemonHref(name),
  };
}

export function toCustomPokemonListItem({
  slug,
  name,
}: CustomPokemon): PokemonListItem {
  return {
    key: `custom-${slug}`,
    name,
    label: "Custom",
    artworkUrl: null,
    href: getCustomPokemonHref(slug),
  };
}
