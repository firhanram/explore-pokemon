"use client";

import { useSearch } from "@repo/hooks/use-search";
import { Input } from "@repo/ui/input";
import { Search, X } from "lucide-react";
import { useRef } from "react";
import {
  BERRY_SEARCH_PARAM,
  validateBerrySearch,
} from "@/features/list/utils/berry-search";

const inputProps = {
  type: "text",
  inputMode: "search",
  enterKeyHint: "search",
  variant: "filled",
  "aria-label": "Search berries",
  placeholder: "Search berries",
  autoComplete: "off",
  spellCheck: false,
  wrapperClassName: "w-full sm:w-100",
  startIcon: <Search />,
} as const;

/** Holds the field's place, disabled, until the URL can be read. */
export function BerrySearchFallback() {
  return <Input {...inputProps} disabled />;
}

export function BerrySearch() {
  const { value, error, change, submit, clear } = useSearch({
    param: BERRY_SEARCH_PARAM,
    validate: validateBerrySearch,
  });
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
