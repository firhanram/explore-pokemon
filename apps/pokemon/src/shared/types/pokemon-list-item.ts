export type PokemonListItem = {
  key: string;
  name: string;
  /** The dex number, or "Custom" for a Pokémon the user added. */
  label: string;
  artworkUrl: string | null;
  href: string;
};
