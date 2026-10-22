// Site settings. `defaultTheme` and `ctaLabel` are the editable props from the Claude Design file.
export const siteConfig = {
  /** Canonical origin, used for metadata, the sitemap and social cards. */
  url: "https://gethali.xyz",
  /** Theme used when the visitor hasn't chosen one: "system" follows prefers-color-scheme. */
  defaultTheme: "system" as "system" | "light" | "dark",
  /** One of: "Join the pilot" · "Request early access" · "Book a walkthrough". */
  ctaLabel: "Join the pilot",
};

export const THEME_STORAGE_KEY = "hali_mk_theme";
export const THEME_COLOR = { light: "#FBFAF7", dark: "#161514" } as const;

/** Header height; anchor targets scroll to sit just below it. */
export const HEADER_OFFSET = 64;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET, behavior: "smooth" });
}
