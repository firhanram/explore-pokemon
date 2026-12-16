import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDebouncedCallback } from "./use-debounced-callback";

describe("useDebouncedCallback", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("calls the callback once the delay passes without another run", () => {
    const callback = vi.fn();
    const { result } = renderHook(() => useDebouncedCallback(callback, 300));

    result.current.run("a");
    vi.advanceTimersByTime(200);
    result.current.run("b");
    vi.advanceTimersByTime(299);
    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledExactlyOnceWith("b");
  });

  it("drops a pending call on cancel", () => {
    const callback = vi.fn();
    const { result } = renderHook(() => useDebouncedCallback(callback, 300));

    result.current.run("a");
    result.current.cancel();
    vi.runAllTimers();

    expect(callback).not.toHaveBeenCalled();
  });

  it("drops a pending call on unmount", () => {
    const callback = vi.fn();
    const { result, unmount } = renderHook(() =>
      useDebouncedCallback(callback, 300),
    );

    result.current.run("a");
    unmount();
    vi.runAllTimers();

    expect(callback).not.toHaveBeenCalled();
  });

  it("calls the latest callback when it changes while a call is pending", () => {
    const first = vi.fn();
    const second = vi.fn();
    const { result, rerender } = renderHook(
      ({ callback }) => useDebouncedCallback(callback, 300),
      { initialProps: { callback: first } },
    );

    result.current.run("a");
    rerender({ callback: second });
    vi.runAllTimers();

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledExactlyOnceWith("a");
  });

  it("keeps the same handle across renders with the same delay", () => {
    const { result, rerender } = renderHook(() =>
      useDebouncedCallback(() => {}, 300),
    );
    const handle = result.current;

    rerender();

    expect(result.current).toBe(handle);
  });
});
