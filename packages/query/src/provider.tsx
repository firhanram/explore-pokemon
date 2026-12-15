"use client";

import {
  type QueryClient,
  type QueryClientConfig,
  QueryClientProvider,
} from "@tanstack/react-query";
import { type ReactNode, useState } from "react";
import { createQueryClient } from "./client";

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
