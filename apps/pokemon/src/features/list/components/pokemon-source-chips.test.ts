import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PokemonSourceChips } from "@/features/list/components/pokemon-source-chips";

function renderChips(props: Parameters<typeof PokemonSourceChips>[0]) {
  const html = renderToStaticMarkup(createElement(PokemonSourceChips, props));
  return [...html.matchAll(/<a\b([^>]*)>([^<]*)<\/a>/g)].map(
    ([, attributes = "", label]) => ({
      label,
      href: attributes.match(/href="([^"]*)"/)?.[1]?.replaceAll("&amp;", "&"),
      active: attributes.includes('aria-current="page"'),
    }),
  );
}

describe("PokemonSourceChips", () => {
  it("shows Original and Custom, with Original active by default", () => {
    expect(renderChips({})).toEqual([
      { label: "Original", href: "/", active: true },
      { label: "Custom", href: "/?source=custom", active: false },
    ]);
  });

  it("keeps the search when switching source", () => {
    expect(renderChips({ source: "custom", query: "moss" })).toEqual([
      { label: "Original", href: "/?q=moss", active: false },
      { label: "Custom", href: "/?q=moss&source=custom", active: true },
    ]);
  });
});
