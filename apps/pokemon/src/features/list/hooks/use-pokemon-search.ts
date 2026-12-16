import { useState } from "react";
import { usePokemonSearchParam } from "@/features/list/hooks/use-pokemon-search-param";
import { validatePokemonSearch } from "@/features/list/utils/pokemon-search";
import { useDebouncedCallback } from "@/shared/hooks/use-debounced-callback";

const SEARCH_DEBOUNCE_MS = 300;

/** The typed value, its validation error, and when it is written to the URL. */
export function usePokemonSearch() {
  const [urlQuery, setUrlQuery] = usePokemonSearchParam();
  const [value, setValue] = useState(urlQuery);
  const [syncedQuery, setSyncedQuery] = useState(urlQuery);
  const debouncedSetUrlQuery = useDebouncedCallback(
    setUrlQuery,
    SEARCH_DEBOUNCE_MS,
  );

  // The URL can change without typing (back button, "Clear search" link); follow it unless it only echoes our own write.
  if (urlQuery !== syncedQuery) {
    setSyncedQuery(urlQuery);
    if (urlQuery.trim() !== value.trim()) {
      setValue(urlQuery);
    }
  }

  const error = validatePokemonSearch(value);

  const change = (next: string) => {
    setValue(next);
    if (validatePokemonSearch(next) === null) {
      debouncedSetUrlQuery.run(next);
    } else {
      debouncedSetUrlQuery.cancel();
    }
  };

  const submit = () => {
    if (error !== null) {
      return;
    }
    debouncedSetUrlQuery.cancel();
    setUrlQuery(value);
  };

  const clear = () => {
    debouncedSetUrlQuery.cancel();
    setValue("");
    setUrlQuery("");
  };

  return { value, error, change, submit, clear };
}
