import { Skeleton } from "@repo/ui/skeleton";
import { StatRowSkeleton } from "@repo/ui/stat-row";

export function PokemonDetailSkeleton() {
  return (
    <div
      role="status"
      aria-busy
      aria-label="Loading Pokémon"
      className="flex flex-col gap-16 pt-8 pb-20 lg:flex-row"
    >
      <Skeleton
        shimmer
        className="aspect-[560/520] w-full rounded-lg lg:w-140 lg:shrink-0"
      />
      <div className="flex flex-1 flex-col gap-10 pt-2">
        <div className="flex flex-col gap-4">
          <Skeleton className="h-2.5 w-14" />
          <Skeleton className="h-12 w-70 max-w-full rounded-md" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <Skeleton className="h-3.5 w-24" />
          {[0, 1].map((index) => (
            <div key={index} className="flex flex-col gap-3">
              <Skeleton className="h-3.5 w-28" />
              <Skeleton className="h-2.5 w-75 max-w-full" />
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-5">
          <Skeleton className="h-3.5 w-26" />
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <StatRowSkeleton key={index} />
          ))}
          <div className="border-border border-t pt-3">
            <Skeleton className="h-2.5 w-10" />
          </div>
        </div>
      </div>
    </div>
  );
}
