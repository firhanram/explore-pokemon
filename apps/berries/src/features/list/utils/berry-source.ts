export const BERRY_SOURCE_PARAM = "source";

export type BerrySource = "all" | "custom";

/** Anything but "custom" lists everything, so a hand-edited URL still works. */
export function parseBerrySourceParam(
  value: string | string[] | undefined,
): BerrySource {
  return (Array.isArray(value) ? value[0] : value) === "custom"
    ? "custom"
    : "all";
}

/** "all" is the default, so it stays out of the URL. */
export function toBerrySourceParam(source: BerrySource) {
  return source === "custom" ? source : undefined;
}
