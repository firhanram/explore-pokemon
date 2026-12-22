export const BERRY_SOURCE_PARAM = "source";

export type BerrySource = "original" | "custom";

/** Anything but "custom" means original, so a hand-edited URL still works. */
export function parseBerrySourceParam(
  value: string | string[] | undefined,
): BerrySource {
  return (Array.isArray(value) ? value[0] : value) === "custom"
    ? "custom"
    : "original";
}

/** "original" is the default, so it stays out of the URL. */
export function toBerrySourceParam(source: BerrySource) {
  return source === "custom" ? source : undefined;
}
