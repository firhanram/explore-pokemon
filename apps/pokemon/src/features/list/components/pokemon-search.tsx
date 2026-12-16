"use client";

import { Input } from "@repo/ui/input";
import { Search, X } from "lucide-react";
import { useRef } from "react";
import { usePokemonSearch } from "@/features/list/hooks/use-pokemon-search";

const inputProps = {
  type: "text",
  inputMode: "search",
  enterKeyHint: "search",
  variant: "filled",
  "aria-label": "Search Pokémon",
  placeholder: "Search Pokémon by name or number",
  autoComplete: "off",
  spellCheck: false,
  wrapperClassName: "w-full sm:w-100",
  startIcon: <Search />,
} as const;

/** Rendered while the URL is not readable yet, so the field holds its place. */
export function PokemonSearchFallback() {
  return <Input {...inputProps} readOnly />;
}

export function PokemonSearch() {
  const { value, error, change, submit, clear } = usePokemonSearch();
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Input
      {...inputProps}
      ref={inputRef}
      value={value}
      onChange={(event) => change(event.target.value)}
      onKeyDown={(event) => event.key === "Enter" && submit()}
      error={error ?? undefined}
      endSlot={
        value && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              clear();
              inputRef.current?.focus();
            }}
            className="-mr-1 flex size-6 items-center justify-center rounded-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            <X aria-hidden />
          </button>
        )
      }
    />
  );
}
