import { buttonClassName } from "@repo/ui/button";
import { ErrorState } from "@repo/ui/error-state";
import { ArrowLeft, SearchX } from "lucide-react";
import Link from "next/link";

export function PokemonNotFound({ name }: { name?: string }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center pb-20">
      <ErrorState
        icon={<SearchX />}
        title="Pokémon not found"
        description={`There's no Pokémon ${name ? `called “${name}”` : "at this address"}. The link may be wrong, or a custom entry was deleted.`}
        action={
          <Link href="/" className={buttonClassName("secondary")}>
            <ArrowLeft aria-hidden />
            Back to all Pokémon
          </Link>
        }
      />
    </div>
  );
}
