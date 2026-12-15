import { berryFlavorColor, berryFlavors } from "@repo/tailwind-config/tokens";

export function FlavorList() {
  return (
    <ul className="flex flex-wrap gap-2">
      {berryFlavors.map((flavor) => (
        <li
          key={flavor}
          className="rounded-full px-3 py-1 font-medium text-text-inverse text-xs capitalize"
          style={{ backgroundColor: berryFlavorColor[flavor] }}
        >
          {flavor}
        </li>
      ))}
    </ul>
  );
}
