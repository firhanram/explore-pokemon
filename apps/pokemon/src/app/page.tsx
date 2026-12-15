import { Button } from "@repo/ui/button";
import { TypeList } from "@/features/list/components/type-list";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="font-semibold text-xl tracking-[-0.5px]">
          Pokémon Library
        </h1>
        <p className="text-sm text-text-secondary">
          Get started by editing{" "}
          <code className="font-mono text-xs">
            apps/pokemon/src/app/page.tsx
          </code>
        </p>
      </header>
      <TypeList />
      <Button
        appName="pokemon"
        className="w-fit rounded-md bg-accent px-4 py-2 font-medium text-sm text-text-inverse hover:bg-accent-hover"
      >
        Open alert
      </Button>
    </main>
  );
}
