import NextLink from "next/link";
import { Logo } from "@/components/hali";
import { CookieSettingsButton } from "@/components/site/CookieConsent";
import { LEGAL_LINKS } from "@/components/site/legal-links";
import { LegalNav } from "./LegalNav";
import "./legal.css";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <a href="#main" className="h-visually-hidden">
        Skip to content
      </a>
      <header className="legal-top">
        <div className="legal-w">
          <NextLink href="/" aria-label="Hali home" style={{ display: "flex" }}>
            <Logo height={24} />
          </NextLink>
          <LegalNav />
        </div>
      </header>
      <main id="main" className="legal-doc">
        <div className="legal-w">{children}</div>
      </main>
      <footer className="legal-foot">
        <div className="legal-w">
          <span>© 2026 PrivexLabs Limited. All rights reserved. Hali is built and owned by PrivexLabs Limited.</span>
          <nav aria-label="Footer">
            {LEGAL_LINKS.map((l) => (
              <NextLink key={l.href} href={l.href} className="footer-link">
                {l.label}
              </NextLink>
            ))}
            <CookieSettingsButton />
          </nav>
        </div>
      </footer>
    </div>
  );
}
