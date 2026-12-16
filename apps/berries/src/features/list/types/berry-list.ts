import type { BerryListItem } from "@/features/list/utils/berry-list-item";
import type { NamedApiResource } from "@/shared/types/pokeapi";

export type BerryListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedApiResource[];
};

export type BerryListPage = {
  count: number;
  items: BerryListItem[];
  totalPages: number;
};
