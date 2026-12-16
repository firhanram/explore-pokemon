export type CustomPokemon = {
  slug: string;
  name: string;
  types: string[];
  abilities: { name: string; isHidden: boolean }[];
  stats: { label: string; value: number }[];
  createdAt: string;
};
