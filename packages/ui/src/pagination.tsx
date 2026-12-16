import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type PageItem = number | "ellipsis-start" | "ellipsis-end";

const MAX_SLOTS = 7;

/** Always shows the first and last page; the window around the current page fills the rest of the slots. */
export function getPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= MAX_SLOTS) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  if (page <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis-end", totalPages];
  }
  if (page >= totalPages - 3) {
    return [
      1,
      "ellipsis-start",
      ...Array.from({ length: 5 }, (_, index) => totalPages - 4 + index),
    ];
  }
  return [
    1,
    "ellipsis-start",
    page - 1,
    page,
    page + 1,
    "ellipsis-end",
    totalPages,
  ];
}

/** Anything that isn't a whole number of at least 1 is page 1, so a bad link still renders. */
export function parsePageParam(value: string | string[] | undefined) {
  const page = Number(Array.isArray(value) ? value[0] : value);
  return Number.isSafeInteger(page) && page >= 1 ? page : 1;
}

export type PageHrefParams = Record<string, string | undefined>;

/** Page 1 has no `page` param, so it shares a URL, and a cache entry, with the bare path. */
export function getPageHref(
  pathname: string,
  page: number,
  params: PageHrefParams = {},
) {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) {
      searchParams.set(key, value);
    }
  }
  if (page > 1) {
    searchParams.set("page", String(page));
  }
  const query = searchParams.toString();
  return query ? `${pathname}?${query}` : pathname;
}

interface PaginationProps {
  page: number;
  totalPages: number;
  pathname: string;
  /** Kept on every page link, e.g. an active search. */
  params?: PageHrefParams;
  className?: string;
}

const pageClassName =
  "inline-flex size-9 items-center justify-center rounded-md font-medium font-mono text-sm";

function StepLink({
  href,
  children,
}: {
  href: string | null;
  children: ReactNode;
}) {
  const className =
    "inline-flex h-9 items-center gap-1.5 rounded-md px-2.5 font-medium text-sm [&_svg]:size-4";

  if (href === null) {
    return (
      <span aria-disabled className={`${className} text-text-tertiary`}>
        {children}
      </span>
    );
  }
  return (
    <Link
      href={href}
      className={`${className} text-text-primary transition-colors hover:bg-surface`}
    >
      {children}
    </Link>
  );
}

export function Pagination({
  page,
  totalPages,
  pathname,
  params,
  className = "",
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav aria-label="Pagination" className={className}>
      <ul className="flex items-center gap-1">
        <li>
          <StepLink
            href={page > 1 ? getPageHref(pathname, page - 1, params) : null}
          >
            <ChevronLeft aria-hidden />
            <span className="max-sm:sr-only">Previous</span>
          </StepLink>
        </li>
        {getPageItems(page, totalPages).map((item) => (
          <li key={item}>
            {typeof item === "number" ? (
              <Link
                href={getPageHref(pathname, item, params)}
                aria-current={item === page ? "page" : undefined}
                aria-label={`Page ${item}`}
                className={`${pageClassName} ${
                  item === page
                    ? "bg-text-primary font-semibold text-text-inverse"
                    : "text-text-secondary transition-colors hover:bg-surface hover:text-text-primary"
                }`}
              >
                {item}
              </Link>
            ) : (
              <span
                aria-hidden
                className={`${pageClassName} text-text-tertiary`}
              >
                …
              </span>
            )}
          </li>
        ))}
        <li>
          <StepLink
            href={
              page < totalPages ? getPageHref(pathname, page + 1, params) : null
            }
          >
            <span className="max-sm:sr-only">Next</span>
            <ChevronRight aria-hidden />
          </StepLink>
        </li>
      </ul>
    </nav>
  );
}
