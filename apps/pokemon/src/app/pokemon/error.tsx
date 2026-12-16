"use client";

import { ErrorState } from "@repo/ui/error-state";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <ErrorState
      className="mt-8 mb-30 rounded-lg border border-border"
      title="Couldn't load Pokémon"
      description="Check your connection and try again."
      onRetry={retry}
    />
  );
}
