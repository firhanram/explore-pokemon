import { toCustomPokemonDetail } from "@/features/detail/utils/pokemon-detail";
import { getCustomPokemon } from "@/shared/api/custom-pokemon";

/** `identifier` is the slug from the URL; not found is `null`. */
export async function getCustomPokemonDetail(identifier: string) {
  const pokemon = await getCustomPokemon(identifier);
  return pokemon ? toCustomPokemonDetail(pokemon) : null;
}
