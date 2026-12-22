import { getPageHref } from "@repo/ui/pagination";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

/** The search query in the URL. Setting it starts over at page 1 and keeps the other params and the scroll position. */
export function useSearchParam(param: string) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get(param) ?? "";

  const setQuery = useCallback(
    (next: string) => {
      const trimmed = next.trim();
      if (trimmed === query.trim()) {
        return;
      }
      const params = {
        ...Object.fromEntries(searchParams),
        page: undefined,
        [param]: trimmed,
      };
      router.replace(getPageHref(pathname, 1, params), { scroll: false });
    },
    [router, pathname, searchParams, param, query],
  );

  return [query, setQuery] as const;
}
