"use client";

import {
  QueryClient,
  type QueryClientConfig,
  QueryClientProvider,
} from "@tanstack/react-query";
import { type ReactNode, useState } from "react";

export const defaultQueryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      // Without this, data prefetched on the server is refetched immediately on the client.
      staleTime: 60 * 1000,
    },
  },
};

export type QueryProviderProps = {
  children: ReactNode;
  /**
   * Merged over `defaultQueryClientConfig`. Read once on mount: the client is
   * created a single time, so later changes to this prop are ignored.
   */
  config?: QueryClientConfig;
  /** Use an existing client instead of creating one; `config` is then ignored. */
  client?: QueryClient;
};

function createQueryClient(config: QueryClientConfig = {}) {
  return new QueryClient({
    ...defaultQueryClientConfig,
    ...config,
    defaultOptions: {
      ...defaultQueryClientConfig.defaultOptions,
      ...config.defaultOptions,
      queries: {
        ...defaultQueryClientConfig.defaultOptions?.queries,
        ...config.defaultOptions?.queries,
      },
      mutations: {
        ...defaultQueryClientConfig.defaultOptions?.mutations,
        ...config.defaultOptions?.mutations,
      },
    },
  });
}

export function QueryProvider({
  children,
  config,
  client,
}: QueryProviderProps) {
  const [ownClient] = useState(() => client ?? createQueryClient(config));

  return (
    <QueryClientProvider client={client ?? ownClient}>
      {children}
    </QueryClientProvider>
  );
}
