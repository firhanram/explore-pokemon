import { QueryClient, type QueryClientConfig } from "@tanstack/react-query";

export const defaultQueryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      // Without this, data prefetched on the server is refetched immediately on the client.
      staleTime: 60 * 1000,
    },
  },
};

/**
 * Merges `config` over `defaultQueryClientConfig`. On the server, create one
 * client per request to prefetch, then pass `dehydrate(client)` to a
 * `HydrationBoundary`; never share a client between requests.
 */
export function createQueryClient(config: QueryClientConfig = {}) {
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
