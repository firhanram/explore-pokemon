import { getPageHref } from "@repo/ui/pagination";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

/** The search query in the URL. Setting it starts over at page 1 and keeps the scroll position. */
export function useSearchParam(param: string) {
  const router = useRouter();
  const pathname = usePathname();
  const query = useSearchParams().get(param) ?? "";

  const setQuery = useCallback(
    (next: string) => {
      const trimmed = next.trim();
      if (trimmed === query.trim()) {
        return;
      }
      router.replace(getPageHref(pathname, 1, { [param]: trimmed }), {
        scroll: false,
      });
    },
    [router, pathname, param, query],
  );

  return [query, setQuery] as const;
}
