"use client";

import { useEffect } from "react";
import { useDataTheme, type Theme } from "@/components/hali/useDataTheme";
import { siteConfig, THEME_COLOR, THEME_STORAGE_KEY } from "@/lib/site-config";

function readSaved(): Theme | null {
  try {
    const s = localStorage.getItem(THEME_STORAGE_KEY);
    return s === "dark" || s === "light" ? s : null;
  } catch {
    return null;
  }
}

function applyTheme(t: Theme) {
  const el = document.documentElement;
  if (t === "dark") el.dataset.theme = "dark";
  else delete el.dataset.theme;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = THEME_COLOR[t];
}

/** Light/dark theme: saved choice wins, otherwise follows the system while defaultTheme is "system". */
export function useTheme() {
  const theme = useDataTheme();

  useEffect(() => {
    // The init script set data-theme; re-apply so theme-color matches too.
    applyTheme(getInitialTheme());
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      if (!readSaved() && siteConfig.defaultTheme === "system") applyTheme(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = () => {
    const t: Theme = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(THEME_STORAGE_KEY, t);
    } catch {}
    applyTheme(t);
  };

  return { theme, toggleTheme };
}

function getInitialTheme(): Theme {
  const pref = siteConfig.defaultTheme;
  return (
    readSaved() ||
    (pref === "system" ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : pref)
  );
}
