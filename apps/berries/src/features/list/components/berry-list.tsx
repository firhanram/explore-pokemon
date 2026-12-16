import { buttonClassName } from "@repo/ui/button";
import { ErrorState } from "@repo/ui/error-state";
import { getPageHref, Pagination } from "@repo/ui/pagination";
import { Plus, SearchX, UserRound, X } from "lucide-react";
import Link from "next/link";
import { BerryCard } from "@/features/list/components/berry-card";
import { BerryGrid } from "@/features/list/components/berry-grid";
import type { BerryListPage } from "@/features/list/types/berry-list";
import { BERRY_SEARCH_PARAM } from "@/features/list/utils/berry-search";
import {
  BERRY_SOURCE_PARAM,
  type BerrySource,
  toBerrySourceParam,
} from "@/features/list/utils/berry-source";
import { formatCount } from "@/shared/utils/berry";

function describeList(count: number, query: string, source: BerrySource) {
  if (query) {
    return `${formatCount(count)} ${count === 1 ? "match" : "matches"} for “${query}”.`;
  }
  if (source === "custom") {
    return `${formatCount(count)} ${count === 1 ? "berry" : "berries"} you created.`;
  }
  return `${formatCount(count)} berries. Compare flavors, firmness, and what each one does in battle.`;
}

export function BerryListDescription({
  count,
  query,
  source,
}: {
  count: number;
  query: string;
  source: BerrySource;
}) {
  return (
    <p className="text-base text-text-secondary">
      {describeList(count, query, source)}
    </p>
  );
}

type BerryListProps = {
  list: BerryListPage;
  page: number;
  pageSize: number;
  query: string;
  source: BerrySource;
};

export function BerryList({
  list,
  page,
  pageSize,
  query,
  source,
}: BerryListProps) {
  const { count, items, totalPages } = list;
  const sourceParams = { [BERRY_SOURCE_PARAM]: toBerrySourceParam(source) };

  if (items.length === 0 && source === "custom" && !query) {
    return (
      <ErrorState
        className="mb-30"
        icon={<UserRound />}
        title="No custom berries yet"
        description="Berries you add are saved to your library and show up here."
        action={
          <Link href="/add" className={buttonClassName()}>
            <Plus aria-hidden />
            Add berry
          </Link>
        }
      />
    );
  }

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
              href={getPageHref("/", 1, sourceParams)}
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
          <li key={berry.key}>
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
          params={{ [BERRY_SEARCH_PARAM]: query, ...sourceParams }}
        />
      </footer>
    </>
  );
}
