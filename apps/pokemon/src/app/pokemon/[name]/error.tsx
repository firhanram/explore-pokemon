"use client";

import { ErrorState } from "@repo/ui/error-state";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <ErrorState
      className="mt-8 mb-30 rounded-lg border border-border"
      title="Something went wrong"
      description="Check your connection and try again."
      onRetry={reset}
    />
  );
}
