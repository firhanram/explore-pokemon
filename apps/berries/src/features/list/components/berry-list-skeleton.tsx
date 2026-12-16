import { ItemCardSkeleton } from "@repo/ui/item-card";
import { Skeleton } from "@repo/ui/skeleton";
import { BerryGrid } from "@/features/list/components/berry-grid";
import { DEFAULT_BERRY_LIST_LIMIT } from "@/features/list/constants";

export function BerryListDescriptionSkeleton() {
  return <Skeleton className="mt-2 h-3.5 w-95 max-w-full" />;
}

export function BerryListSkeleton({
  count = DEFAULT_BERRY_LIST_LIMIT,
}: {
  count?: number;
}) {
  return (
    <div role="status" aria-busy aria-label="Loading berries">
      <BerryGrid>
        {Array.from({ length: count }, (_, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: placeholders have no identity
          <li key={index}>
            <ItemCardSkeleton />
          </li>
        ))}
      </BerryGrid>
    </div>
  );
}
