"use client";

import { ErrorState } from "@repo/ui/error-state";
import { PageHeader } from "@repo/ui/page-header";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto w-full max-w-360 px-6 sm:px-16">
      <PageHeader
        title="Berries"
        description={
          <p className="text-base text-text-secondary">
            Search berries by name.
          </p>
        }
      />
      <ErrorState
        className="mt-6 mb-30 rounded-lg border border-border"
        title="Couldn't load berries"
        description="Check your connection and try again."
        onRetry={retry}
      />
    </main>
  );
}
