"use client";

import {
  type DehydratedState,
  HydrationBoundary,
  useQueryClient,
} from "@tanstack/react-query";
import { type ReactNode, useMemo } from "react";

interface CacheFirstHydrationBoundaryProps {
  state: DehydratedState;
  children: ReactNode;
}

/**
 * Skips queries the browser already has data for. A Server Component page runs
 * again on every client-side navigation, and its fresh prefetch would otherwise
 * replace cached data, e.g. drop the pages loaded with "Load more".
 */
export function CacheFirstHydrationBoundary({
  state,
  children,
}: CacheFirstHydrationBoundaryProps) {
  const queryClient = useQueryClient();
  const missingState = useMemo(
    () => ({
      ...state,
      queries: state.queries.filter(
        ({ queryHash }) =>
          queryClient.getQueryCache().get(queryHash)?.state.data === undefined,
      ),
    }),
    [state, queryClient],
  );

  return <HydrationBoundary state={missingState}>{children}</HydrationBoundary>;
}
