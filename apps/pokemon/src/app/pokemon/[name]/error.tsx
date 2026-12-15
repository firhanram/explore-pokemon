"use client";

import { ErrorState } from "@repo/ui/error-state";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const { reset: resetQueries } = useQueryErrorResetBoundary();

  return (
    <ErrorState
      className="mt-8 mb-30 rounded-lg border border-border"
      title="Couldn't load Pokémon"
      description="Check your connection and try again."
      onRetry={() => {
        resetQueries();
        reset();
      }}
    />
  );
}
