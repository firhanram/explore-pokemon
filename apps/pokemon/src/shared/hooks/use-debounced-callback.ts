import { useCallback, useEffect, useMemo, useRef } from "react";

/** Calls `callback` once `delay` ms pass without another `run`. Pending calls are dropped on unmount. */
export function useDebouncedCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  delay: number,
) {
  const callbackRef = useRef(callback);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const cancel = useCallback(() => clearTimeout(timeoutRef.current), []);

  useEffect(() => cancel, [cancel]);

  return useMemo(
    () => ({
      run: (...args: Args) => {
        cancel();
        timeoutRef.current = setTimeout(
          () => callbackRef.current(...args),
          delay,
        );
      },
      cancel,
    }),
    [cancel, delay],
  );
}
