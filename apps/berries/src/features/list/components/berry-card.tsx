import { ItemCard } from "@repo/ui/item-card";
import { Cherry } from "lucide-react";
import Link from "next/link";
import type { BerryListItem } from "@/features/list/utils/berry-list-item";
import { BerrySprite } from "@/shared/components/berry-sprite";

export function BerryCard({ berry }: { berry: BerryListItem }) {
  return (
    <Link
      href={berry.href}
      className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-text-primary focus-visible:outline-offset-2"
    >
      <ItemCard
        number={berry.label}
        name={berry.name}
        placeholderIcon={<Cherry aria-hidden />}
        image={
          berry.spriteUrl ? (
            <BerrySprite src={berry.spriteUrl} size={60} />
          ) : undefined
        }
      />
    </Link>
  );
}
