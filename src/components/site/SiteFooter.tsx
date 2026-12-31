import NextLink from "next/link";
import { Logo } from "@/components/hali";
import { siteConfig } from "@/lib/site-config";
import { CookieSettingsButton } from "./CookieConsent";
import { LEGAL_LINKS } from "./legal-links";

const PRODUCT_LINKS = [
  { href: "/prompts", label: "All prompts" },
  { href: "/categories", label: "Categories" },
  { href: "/search", label: "Search" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer style={{ borderTop: "1px solid var(--border-subtle)" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "40px var(--gutter)",
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
          alignItems: "flex-start",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: 420, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Logo variant="symbol" height={28} />
            <span style={{ font: "600 16px var(--font-sans)", color: "var(--text-primary)" }}>GetHali</span>
          </div>
          <p style={{ margin: 0, font: "var(--type-supporting)", color: "var(--text-secondary)" }}>
            A curated AI prompt library with practical prompts, examples, and customization tips for better results.
          </p>
          <span style={{ font: "var(--type-supporting)", color: "var(--text-tertiary)" }}>
            © 2026 {siteConfig.owner} · GetHali
          </span>
        </div>
        <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
          <nav aria-label="Product" style={{ display: "flex", flexDirection: "column", gap: 10, font: "var(--type-supporting)" }}>
            <span style={{ color: "var(--text-tertiary)", fontWeight: 600 }}>Library</span>
            {PRODUCT_LINKS.map((l) => (
              <NextLink key={l.href} href={l.href} className="footer-link">
                {l.label}
              </NextLink>
            ))}
          </nav>
          <nav aria-label="Legal" style={{ display: "flex", flexDirection: "column", gap: 10, font: "var(--type-supporting)" }}>
            <span style={{ color: "var(--text-tertiary)", fontWeight: 600 }}>Legal</span>
            {LEGAL_LINKS.map((l) => (
              <NextLink key={l.href} href={l.href} className="footer-link">
                {l.label}
              </NextLink>
            ))}
            <CookieSettingsButton />
          </nav>
        </div>
      </div>
    </footer>
  );
}
