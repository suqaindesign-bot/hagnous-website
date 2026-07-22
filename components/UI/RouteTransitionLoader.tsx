"use client";

import { usePathname } from "next/navigation";
import PremiumLoader from "./PremiumLoader";

/* Remounts PremiumLoader on every route change (pathname key), so
   useLoading re-runs its full sequence per navigation instead of only on
   the initial page load. The remount commits in the same render as the
   incoming page, so the loader covers the new route from its first frame,
   and useLoading's effect cleanup restores the scroll lock + <html>
   data-attributes between runs.

   Keyed on pathname only (not useSearchParams) so client-side query-param
   updates — e.g. product filters — never replay the loader, and no
   Suspense boundary is needed. Mobile stays disabled via the existing
   guards inside PremiumLoader/useLoading, which run on every mount. */
export default function RouteTransitionLoader() {
  const pathname = usePathname();

  return <PremiumLoader key={pathname} />;
}
