import { buttonClassName } from "@repo/ui/button";
import { PageHeader } from "@repo/ui/page-header";
import { getPageHref, parsePageParam } from "@repo/ui/pagination";
import { Plus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getBerryList } from "@/features/list/api/berry-list";
import {
  BerryList,
  BerryListDescription,
} from "@/features/list/components/berry-list";
import {
  BerryListDescriptionSkeleton,
  BerryListSkeleton,
} from "@/features/list/components/berry-list-skeleton";
import {
  BerrySearch,
  BerrySearchFallback,
} from "@/features/list/components/berry-search";
import { BerrySourceChips } from "@/features/list/components/berry-source-chips";
import { DEFAULT_BERRY_LIST_LIMIT } from "@/features/list/constants";
import {
  BERRY_SEARCH_PARAM,
  parseBerrySearchParam,
} from "@/features/list/utils/berry-search";
import {
  BERRY_SOURCE_PARAM,
  parseBerrySourceParam,
  toBerrySourceParam,
} from "@/features/list/utils/berry-source";

async function readListParams(searchParams: PageProps<"/">["searchParams"]) {
  const params = await searchParams;
  return {
    page: parsePageParam(params.page),
    query: parseBerrySearchParam(params[BERRY_SEARCH_PARAM]),
    source: parseBerrySourceParam(params[BERRY_SOURCE_PARAM]),
  };
}

async function BerryListCount({ searchParams }: PageProps<"/">) {
  const { page, query, source } = await readListParams(searchParams);
  const { count } = await getBerryList({ page, query, source });
  return <BerryListDescription count={count} query={query} source={source} />;
}

async function BerryListSourceChips({ searchParams }: PageProps<"/">) {
  const { query, source } = await readListParams(searchParams);
  return <BerrySourceChips source={source} query={query} />;
}

async function BerryListResults({ searchParams }: PageProps<"/">) {
  const { page, query, source } = await readListParams(searchParams);
  const list = await getBerryList({ page, query, source });

  if (page > list.totalPages && list.totalPages > 0) {
    redirect(
      getPageHref("/", list.totalPages, {
        [BERRY_SEARCH_PARAM]: query,
        [BERRY_SOURCE_PARAM]: toBerrySourceParam(source),
      }),
    );
  }
  return (
    <BerryList
      list={list}
      page={page}
      pageSize={DEFAULT_BERRY_LIST_LIMIT}
      query={query}
      source={source}
    />
  );
}

export default function Home(props: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-360 px-6 sm:px-16">
      <PageHeader
        title="Berries"
        description={
          <Suspense fallback={<BerryListDescriptionSkeleton />}>
            <BerryListCount {...props} />
          </Suspense>
        }
        actions={
          <>
            <Suspense fallback={<BerrySearchFallback />}>
              <BerrySearch />
            </Suspense>
            <Link href="/add" className={`${buttonClassName()} shrink-0`}>
              <Plus aria-hidden />
              Add berry
            </Link>
          </>
        }
      />
      <Suspense fallback={<BerrySourceChips />}>
        <BerryListSourceChips {...props} />
      </Suspense>
      <Suspense fallback={<BerryListSkeleton />}>
        <BerryListResults {...props} />
      </Suspense>
    </main>
  );
}
