import {
  defaultShouldDehydrateQuery,
  QueryClient,
  type QueryClientConfig,
} from "@tanstack/react-query";

export const defaultQueryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      // Without this, data prefetched on the server is refetched immediately on the client.
      staleTime: 60 * 1000,
    },
    dehydrate: {
      // Lets a Server Component start a prefetch without awaiting it: the pending
      // promise streams to the browser and a Suspense boundary waits for it.
      shouldDehydrateQuery: (query) =>
        defaultShouldDehydrateQuery(query) || query.state.status === "pending",
    },
  },
};

/** On the server, create one per request: a shared client would leak data between users. */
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
      dehydrate: {
        ...defaultQueryClientConfig.defaultOptions?.dehydrate,
        ...config.defaultOptions?.dehydrate,
      },
    },
  });
}
