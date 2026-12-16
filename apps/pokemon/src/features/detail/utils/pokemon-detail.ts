import type {
  AbilityResponse,
  CustomPokemonDetail,
  PokemonDetail,
  PokemonResponse,
} from "@/features/detail/types/pokemon-detail";
import type { CustomPokemon } from "@/shared/types/custom-pokemon";
import { formatDexNumber, formatPokemonName } from "@/shared/utils/pokemon";

const statLabels: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

/**
 * Prefers the newest English in-game text, which is the short sentence the
 * design shows; falls back to the effect summary.
 */
export function getAbilityDescription(ability: AbilityResponse) {
  const flavorText = ability.flavor_text_entries
    .filter((entry) => entry.language.name === "en")
    .at(-1)?.flavor_text;
  const text =
    flavorText ??
    ability.effect_entries.find((entry) => entry.language.name === "en")
      ?.short_effect;
  return text ? text.replace(/\s+/g, " ").trim() : null;
}

export function toPokemonDetail(
  pokemon: PokemonResponse,
  abilityDescriptions: (string | null)[],
): PokemonDetail {
  const stats = pokemon.stats.map(({ stat, base_stat }) => ({
    label: statLabels[stat.name] ?? formatPokemonName(stat.name),
    value: base_stat,
  }));

  return {
    id: pokemon.id,
    name: formatPokemonName(pokemon.name),
    dexNumber: formatDexNumber(pokemon.id),
    artworkUrl:
      pokemon.sprites.other?.["official-artwork"]?.front_default ?? null,
    types: [...pokemon.types]
      .sort((a, b) => a.slot - b.slot)
      .map(({ type }) => formatPokemonName(type.name)),
    abilities: pokemon.abilities.map(({ ability, is_hidden }, index) => ({
      name: formatPokemonName(ability.name),
      isHidden: is_hidden ?? false,
      description: abilityDescriptions[index] ?? null,
    })),
    stats,
    totalStats: stats.reduce((total, { value }) => total + value, 0),
  };
}

export function toCustomPokemonDetail(
  pokemon: CustomPokemon,
): CustomPokemonDetail {
  return {
    name: pokemon.name,
    artworkUrl: null,
    types: pokemon.types,
    abilities: pokemon.abilities.map((ability) => ({
      ...ability,
      description: null,
    })),
    stats: pokemon.stats,
    totalStats: pokemon.stats.reduce((total, { value }) => total + value, 0),
  };
}
