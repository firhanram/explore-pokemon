import { useState } from "react";
import { useDebouncedCallback } from "./use-debounced-callback";
import { useSearchParam } from "./use-search-param";

const SEARCH_DEBOUNCE_MS = 300;

interface UseSearchOptions {
  param: string;
  /** Returns an error message, or null when the query can be searched. */
  validate: (query: string) => string | null;
}

/** The typed value, its validation error, and when it is written to the URL. */
export function useSearch({ param, validate }: UseSearchOptions) {
  const [urlQuery, setUrlQuery] = useSearchParam(param);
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

  const error = validate(value);

  const change = (next: string) => {
    setValue(next);
    if (validate(next) === null) {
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
