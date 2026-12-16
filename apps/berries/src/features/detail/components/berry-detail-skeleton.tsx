import { Skeleton } from "@repo/ui/skeleton";
import { StatRowSkeleton } from "@repo/ui/stat-row";

const PROPERTY_COUNT = 6;
const FLAVOR_COUNT = 5;

export function BerryDetailSkeleton() {
  return (
    <div
      role="status"
      aria-busy
      aria-label="Loading berry"
      className="flex flex-col gap-16 pt-8 pb-20 lg:flex-row"
    >
      <div className="flex flex-col gap-10 lg:w-110 lg:shrink-0">
        <Skeleton shimmer className="h-90 rounded-lg" />
        <div className="flex flex-col gap-1">
          <Skeleton className="h-3.5 w-24" />
          {Array.from({ length: PROPERTY_COUNT }, (_, index) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: placeholders have no identity
              key={index}
              className="flex justify-between border-border border-b py-4"
            >
              <Skeleton className="h-2.5 w-22" />
              <Skeleton className="h-2.5 w-12" />
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-10 pt-2">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <Skeleton className="h-2.5 w-10" />
            <Skeleton className="h-10 w-75 max-w-full rounded-md" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
          <div className="flex flex-col gap-3 rounded-md bg-surface px-6 py-5">
            <Skeleton className="h-2.5 w-22" />
            <Skeleton className="h-2.5 w-105 max-w-full" />
          </div>
        </div>
        <div className="flex max-w-140 flex-col gap-3.5">
          <Skeleton className="h-3.5 w-30" />
          {Array.from({ length: FLAVOR_COUNT }, (_, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: placeholders have no identity
            <StatRowSkeleton key={index} />
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <Skeleton className="h-3.5 w-26" />
          <div className="flex items-center gap-3">
            <Skeleton className="h-6 w-14 rounded-full" />
            <Skeleton className="h-2.5 w-16" />
          </div>
        </div>
      </div>
    </div>
  );
}
