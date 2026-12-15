import { pokemonTypeColor, pokemonTypes } from "@repo/tailwind-config/tokens";

export function TypeList() {
  return (
    <ul className="flex flex-wrap gap-2">
      {pokemonTypes.map((type) => (
        <li
          key={type}
          className="rounded-full px-3 py-1 font-medium text-text-inverse text-xs capitalize"
          style={{ backgroundColor: pokemonTypeColor[type] }}
        >
          {type}
        </li>
      ))}
    </ul>
  );
}
