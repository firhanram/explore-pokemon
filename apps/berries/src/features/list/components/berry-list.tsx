import { buttonClassName } from "@repo/ui/button";
import { ErrorState } from "@repo/ui/error-state";
import { Pagination } from "@repo/ui/pagination";
import { SearchX, X } from "lucide-react";
import Link from "next/link";
import { BerryCard } from "@/features/list/components/berry-card";
import { BerryGrid } from "@/features/list/components/berry-grid";
import type { BerryListPage } from "@/features/list/types/berry-list";
import { BERRY_SEARCH_PARAM } from "@/features/list/utils/berry-search";
import { formatCount } from "@/shared/utils/berry";

export function BerryListDescription({
  count,
  query,
}: {
  count: number;
  query: string;
}) {
  return (
    <p className="text-base text-text-secondary">
      {query
        ? `${formatCount(count)} ${count === 1 ? "match" : "matches"} for “${query}”.`
        : `${formatCount(count)} berries. Compare flavors, firmness, and what each one does in battle.`}
    </p>
  );
}

type BerryListProps = {
  list: BerryListPage;
  page: number;
  pageSize: number;
  query: string;
};

export function BerryList({ list, page, pageSize, query }: BerryListProps) {
  const { count, items, totalPages } = list;

  if (items.length === 0) {
    return (
      <ErrorState
        className="mb-30"
        icon={<SearchX />}
        title={query ? `No berries match “${query}”` : "No berries found"}
        description={query ? "Check the spelling and try again." : undefined}
        action={
          query ? (
            <Link
              href="/"
              scroll={false}
              className={buttonClassName("secondary")}
            >
              <X aria-hidden />
              Clear search
            </Link>
          ) : undefined
        }
      />
    );
  }

  const firstShown = (page - 1) * pageSize + 1;
  const lastShown = firstShown + items.length - 1;

  return (
    <>
      <BerryGrid>
        {items.map((berry) => (
          <li key={berry.id}>
            <BerryCard berry={berry} />
          </li>
        ))}
      </BerryGrid>
      <footer className="flex flex-col items-center justify-between gap-3 pt-10 pb-18 sm:flex-row">
        <p className="text-sm text-text-secondary">
          Showing {formatCount(firstShown)}–{formatCount(lastShown)} of{" "}
          {formatCount(count)}
        </p>
        <Pagination
          page={page}
          totalPages={totalPages}
          pathname="/"
          params={{ [BERRY_SEARCH_PARAM]: query }}
        />
      </footer>
    </>
  );
}
