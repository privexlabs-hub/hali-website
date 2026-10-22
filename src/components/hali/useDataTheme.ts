"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const o = new MutationObserver(onChange);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => o.disconnect();
}

const getSnapshot = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/** Current `<html data-theme>`; `null` during SSR and hydration, so markup matches the server. */
export function useDataTheme(): Theme | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
