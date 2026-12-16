import type { NamedApiResource } from "@/shared/types/pokeapi";
import {
  formatBerryNumber,
  formatName,
  getBerryHref,
  getBerryId,
  getBerryItemName,
  getBerrySpriteUrl,
} from "@/shared/utils/berry";

export type BerryListItem = {
  id: number;
  name: string;
  number: string;
  spriteUrl: string;
  href: string;
};

export function toBerryListItem({
  name,
  url,
}: NamedApiResource): BerryListItem {
  const id = getBerryId(url);
  return {
    id,
    name: formatName(name),
    number: formatBerryNumber(id),
    spriteUrl: getBerrySpriteUrl(getBerryItemName(name)),
    href: getBerryHref(name),
  };
}
