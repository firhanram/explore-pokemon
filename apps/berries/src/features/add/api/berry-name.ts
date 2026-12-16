import { POKEAPI_BASE_URL } from "@repo/config/api";
import { cacheLife } from "next/cache";

/** `slug` is a PokeAPI berry name, e.g. "cheri". */
export async function isBerryNameTaken(slug: string) {
  "use cache";
  cacheLife("days");

  const response = await fetch(
    `${POKEAPI_BASE_URL}/berry/${encodeURIComponent(slug)}/`,
    { method: "HEAD" },
  );
  if (response.status === 404) {
    return false;
  }
  if (!response.ok) {
    throw new Error(
      `Failed to check berry "${slug}": ${response.status} ${response.statusText}`,
    );
  }
  return true;
}
