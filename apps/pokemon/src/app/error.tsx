"use client";

import { ErrorState } from "@repo/ui/error-state";
import { PageHeader } from "@repo/ui/page-header";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const { reset: resetQueries } = useQueryErrorResetBoundary();

  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 sm:px-16">
      <PageHeader title="Pokémon" />
      <ErrorState
        className="mt-6 mb-30 rounded-lg border border-border"
        title="Couldn't load Pokémon"
        description="Check your connection and try again."
        onRetry={() => {
          resetQueries();
          reset();
        }}
      />
    </main>
  );
}
