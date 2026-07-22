"use client";

import { useEffect, useState } from "react";

export default function useSafeMotion() {
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePreference = () => {
      setCanAnimate(desktop.matches && !reducedMotion.matches);
    };

    updatePreference();
    desktop.addEventListener("change", updatePreference);
    reducedMotion.addEventListener("change", updatePreference);

    return () => {
      desktop.removeEventListener("change", updatePreference);
      reducedMotion.removeEventListener("change", updatePreference);
    };
  }, []);

  return canAnimate;
}
