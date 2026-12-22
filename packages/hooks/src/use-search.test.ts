import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useSearch } from "./use-search";

const navigation = vi.hoisted(() => ({
  search: "",
  replace: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/list",
  useRouter: () => ({ replace: navigation.replace }),
  useSearchParams: () => new URLSearchParams(navigation.search),
}));

const validate = (query: string) =>
  /\d/.test(query) ? "Use letters only." : null;

function renderSearch() {
  return renderHook(() => useSearch({ param: "q", validate }));
}

describe("useSearch", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    navigation.search = "";
    navigation.replace.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts from the query in the URL", () => {
    navigation.search = "q=pika";
    const { result } = renderSearch();

    expect(result.current.value).toBe("pika");
    expect(result.current.error).toBeNull();
  });

  it("writes a valid value to the URL after the debounce, on page 1", () => {
    navigation.search = "q=old&page=3";
    const { result } = renderSearch();

    act(() => result.current.change("char"));
    expect(result.current.value).toBe("char");
    expect(navigation.replace).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(300));
    expect(navigation.replace).toHaveBeenCalledExactlyOnceWith("/list?q=char", {
      scroll: false,
    });
  });

  it("keeps the other params when searching and clearing", () => {
    navigation.search = "source=custom&q=old&page=3";
    const { result } = renderSearch();

    act(() => result.current.change("char"));
    act(() => result.current.submit());
    expect(navigation.replace).toHaveBeenLastCalledWith(
      "/list?source=custom&q=char",
      { scroll: false },
    );

    act(() => result.current.clear());
    expect(navigation.replace).toHaveBeenLastCalledWith("/list?source=custom", {
      scroll: false,
    });
  });

  it("shows the error and leaves the URL alone for an invalid value", () => {
    const { result } = renderSearch();

    act(() => result.current.change("char"));
    act(() => result.current.change("char1"));
    act(() => vi.runAllTimers());

    expect(result.current.error).toBe("Use letters only.");
    expect(navigation.replace).not.toHaveBeenCalled();
  });

  it("writes to the URL right away on submit", () => {
    const { result } = renderSearch();

    act(() => result.current.change("bulba"));
    act(() => result.current.submit());
    expect(navigation.replace).toHaveBeenCalledExactlyOnceWith(
      "/list?q=bulba",
      {
        scroll: false,
      },
    );

    act(() => vi.runAllTimers());
    expect(navigation.replace).toHaveBeenCalledOnce();
  });

  it("does not submit an invalid value", () => {
    const { result } = renderSearch();

    act(() => result.current.change("123"));
    act(() => result.current.submit());

    expect(navigation.replace).not.toHaveBeenCalled();
  });

  it("does not write a value that only differs from the URL by whitespace", () => {
    navigation.search = "q=pika";
    const { result } = renderSearch();

    act(() => result.current.change(" pika "));
    act(() => result.current.submit());

    expect(navigation.replace).not.toHaveBeenCalled();
  });

  it("clears the value and the URL", () => {
    navigation.search = "q=pika";
    const { result } = renderSearch();

    act(() => result.current.clear());

    expect(result.current.value).toBe("");
    expect(navigation.replace).toHaveBeenCalledExactlyOnceWith("/list", {
      scroll: false,
    });
  });

  it("follows a URL change that did not come from typing", () => {
    navigation.search = "q=pika";
    const { result, rerender } = renderSearch();

    navigation.search = "q=eevee";
    rerender();

    expect(result.current.value).toBe("eevee");
  });

  it("keeps the typed spacing when the URL echoes its own write", () => {
    const { result, rerender } = renderSearch();

    act(() => result.current.change("mr mime "));
    act(() => vi.runAllTimers());
    navigation.search = "q=mr+mime";
    rerender();

    expect(result.current.value).toBe("mr mime ");
  });
});
