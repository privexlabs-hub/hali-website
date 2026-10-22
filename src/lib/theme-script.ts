import { siteConfig, THEME_COLOR, THEME_STORAGE_KEY } from "./site-config";

/**
 * Inline <head> script: applies the saved/system theme before first paint so dark mode doesn't flash.
 * Mirrors the logic in useTheme() (src/components/site/useTheme.ts).
 */
export const themeInitScript = `(function(){try{var s=null;try{s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)})}catch(e){}var p=${JSON.stringify(siteConfig.defaultTheme)};var t=(s==="dark"||s==="light")?s:(p==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):p);if(t==="dark")document.documentElement.dataset.theme="dark";var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==="dark"?${JSON.stringify(
  THEME_COLOR.dark,
)}:${JSON.stringify(THEME_COLOR.light)}}catch(e){}})();`;
