// Site settings.
export const siteConfig = {
  name: "GetHali",
  /** Canonical origin, used for metadata, the sitemap and social cards. */
  url: "https://gethali.xyz",
  /** Theme used when the visitor hasn't chosen one: "system" follows prefers-color-scheme. */
  defaultTheme: "system" as "system" | "light" | "dark",
  title: "GetHali | AI prompt library for better results",
  description:
    "GetHali is a curated AI prompt library with practical prompts, examples, and customization tips for ChatGPT, Claude, Gemini, Midjourney, and more.",
  contactEmail: "tryhalihq@gmail.com",
  owner: "PrivexLabs Limited",
};

export const THEME_STORAGE_KEY = "hali_mk_theme";
export const THEME_COLOR = { light: "#FBFAF7", dark: "#161514" } as const;

/** Header height; anchor targets scroll to sit just below it. */
export const HEADER_OFFSET = 64;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET, behavior: "smooth" });
}
