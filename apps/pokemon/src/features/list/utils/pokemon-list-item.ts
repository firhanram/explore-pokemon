import type { CustomPokemon } from "@/shared/types/custom-pokemon";
import type { NamedApiResource } from "@/shared/types/pokeapi";
import type { PokemonListItem } from "@/shared/types/pokemon-list-item";
import {
  formatDexNumber,
  formatPokemonName,
  getCustomPokemonHref,
  getPokemonArtworkUrl,
  getPokemonHref,
  getPokemonId,
} from "@/shared/utils/pokemon";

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
