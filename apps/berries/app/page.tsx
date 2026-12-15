import { berryFlavorColor, berryFlavors } from "@repo/tailwind-config/tokens";
import { Button } from "@repo/ui/button";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="font-semibold text-xl tracking-[-0.5px]">
          Berries Library
        </h1>
        <p className="text-sm text-text-secondary">
          Get started by editing{" "}
          <code className="font-mono text-xs">apps/berries/app/page.tsx</code>
        </p>
      </header>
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
      <Button
        appName="berries"
        className="w-fit rounded-md bg-accent px-4 py-2 font-medium text-sm text-text-inverse hover:bg-accent-hover"
      >
        Open alert
      </Button>
    </main>
  );
}
