import type { Metadata } from "next";
import NextLink from "next/link";
import { Logo } from "@/components/hali";

export const metadata: Metadata = { title: "Page not found — Hali" };

/** 404 from the design system's ui_kits/patterns/States (ErrorPage). */
export default function NotFound() {
  return (
    <main
      id="main"
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "48px var(--gutter)",
        textAlign: "center",
        background: "var(--surface-page)",
        color: "var(--text-primary)",
      }}
    >
      <div style={{ maxWidth: 440, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <Logo variant="symbol" height={36} />
        <div style={{ font: "var(--type-reference)", color: "var(--text-tertiary)" }}>404</div>
        <h1 style={{ margin: 0, font: "var(--type-headline-sm)", letterSpacing: "var(--tracking-heading)" }}>
          We couldn&apos;t find that page
        </h1>
        <p style={{ margin: 0, font: "var(--type-body-client)", color: "var(--text-secondary)" }}>
          The link may be mistyped or the page may have moved.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginTop: 4 }}>
          <NextLink href="/" className="btn-primary">
            Go to Home
          </NextLink>
        </div>
      </div>
    </main>
  );
}
