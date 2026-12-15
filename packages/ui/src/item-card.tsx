import type { ReactNode } from "react";
import { Skeleton } from "./skeleton";

interface ItemCardProps {
  /** Already formatted, e.g. "#0001". */
  number: string;
  name: string;
  /** Shown in the art area when there is no `image`. */
  placeholderIcon: ReactNode;
  image?: ReactNode;
}

/** Wrap it in a link with the `group` class to get the hover border. */
export function ItemCard({
  number,
  name,
  placeholderIcon,
  image,
}: ItemCardProps) {
  return (
    <article className="flex flex-col gap-3.5 rounded-lg border border-border bg-bg p-3 transition-colors group-hover:border-text-tertiary">
      <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-md bg-surface text-text-tertiary [&>svg]:size-7">
        {image ?? placeholderIcon}
      </div>
      <div className="flex flex-col gap-2 px-1 pb-1">
        <span className="font-mono text-text-tertiary text-xs">{number}</span>
        <h2 className="truncate font-semibold text-base text-text-primary">
          {name}
        </h2>
      </div>
    </article>
  );
}

export function ItemCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex flex-col gap-3.5 rounded-lg border border-border bg-bg p-3"
    >
      <Skeleton shimmer className="h-44 rounded-md" />
      <div className="flex flex-col gap-[13px] px-1 pt-[3px] pb-[7px]">
        <Skeleton className="h-2.5 w-10" />
        <Skeleton className="h-3.5 w-30" />
      </div>
    </div>
  );
}
