import { toCustomBerryDetail } from "@/features/detail/utils/berry-detail";
import { getCustomBerry } from "@/shared/api/custom-berry";

/** `identifier` is the slug from the URL; not found is `null`. */
export async function getCustomBerryDetail(identifier: string) {
  const berry = await getCustomBerry(identifier);
  return berry ? toCustomBerryDetail(berry) : null;
}
