"use client";

import { useCallback, useSyncExternalStore } from "react";

/* SSR-safe media query hook. `serverFallback` is used for the server render
   and the hydration pass, so there is never a hydration mismatch — the real
   value arrives on the first client snapshot after mount. */
export default function useMediaQuery(query: string, serverFallback = false) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mediaQueryList = window.matchMedia(query);
      mediaQueryList.addEventListener("change", onStoreChange);
      return () => mediaQueryList.removeEventListener("change", onStoreChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverFallback,
  );
}
