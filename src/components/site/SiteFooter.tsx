import NextLink from "next/link";
import { Logo } from "@/components/hali";
import { CookieSettingsButton } from "./CookieConsent";
import { LEGAL_LINKS } from "./legal-links";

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
          alignItems: "center",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <Logo variant="symbol" height={28} />
          <span style={{ font: "var(--type-supporting)", color: "var(--text-tertiary)" }}>
            © 2026 PrivexLabs Limited · Hali, commercial records for design agencies
          </span>
        </div>
        <nav aria-label="Footer" style={{ display: "flex", gap: 20, flexWrap: "wrap", font: "var(--type-supporting)" }}>
          {LEGAL_LINKS.map((l) => (
            <NextLink key={l.href} href={l.href} className="footer-link">
              {l.label}
            </NextLink>
          ))}
          <CookieSettingsButton />
        </nav>
      </div>
    </footer>
  );
}
