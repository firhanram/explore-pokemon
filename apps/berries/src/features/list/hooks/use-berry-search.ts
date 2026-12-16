import { useState } from "react";
import { useBerrySearchParam } from "@/features/list/hooks/use-berry-search-param";
import { validateBerrySearch } from "@/features/list/utils/berry-search";
import { useDebouncedCallback } from "@/shared/hooks/use-debounced-callback";

const SEARCH_DEBOUNCE_MS = 300;

/** The typed value, its validation error, and when it is written to the URL. */
export function useBerrySearch() {
  const [urlQuery, setUrlQuery] = useBerrySearchParam();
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

  const error = validateBerrySearch(value);

  const change = (next: string) => {
    setValue(next);
    if (validateBerrySearch(next) === null) {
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
