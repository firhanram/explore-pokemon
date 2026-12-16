import { getPageHref } from "@repo/ui/pagination";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { POKEMON_SEARCH_PARAM } from "@/features/list/utils/pokemon-search";

/** The search query in the URL. Setting it starts over at page 1 and keeps the scroll position. */
export function usePokemonSearchParam() {
  const router = useRouter();
  const pathname = usePathname();
  const query = useSearchParams().get(POKEMON_SEARCH_PARAM) ?? "";

  const setQuery = useCallback(
    (next: string) => {
      const trimmed = next.trim();
      if (trimmed === query.trim()) {
        return;
      }
      router.replace(
        getPageHref(pathname, 1, { [POKEMON_SEARCH_PARAM]: trimmed }),
        { scroll: false },
      );
    },
    [router, pathname, query],
  );

  return [query, setQuery] as const;
}
