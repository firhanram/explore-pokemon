import type { NamedApiResource } from "@/shared/types/pokeapi";
import {
  formatDexNumber,
  formatPokemonName,
  getPokemonArtworkUrl,
  getPokemonHref,
  getPokemonId,
} from "@/shared/utils/pokemon";

export type PokemonListItem = {
  id: number;
  name: string;
  dexNumber: string;
  artworkUrl: string;
  href: string;
};

export function toPokemonListItem({
  name,
  url,
}: NamedApiResource): PokemonListItem {
  const id = getPokemonId(url);
  return {
    id,
    name: formatPokemonName(name),
    dexNumber: formatDexNumber(id),
    artworkUrl: getPokemonArtworkUrl(id),
    href: getPokemonHref(name),
  };
}
