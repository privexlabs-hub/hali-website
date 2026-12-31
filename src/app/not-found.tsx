import NextLink from "next/link";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <SiteHeader />
      <main style={{ maxWidth: 860, margin: "0 auto", padding: "72px var(--gutter)" }}>
        <p style={{ margin: 0, font: "var(--type-overline)", color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: ".08em" }}>404</p>
        <h1 style={{ margin: "10px 0 12px", font: "600 clamp(32px,5vw,52px)/1.1 var(--font-display)", letterSpacing: "-0.03em" }}>Page not found</h1>
        <p style={{ margin: "0 0 20px", font: "var(--type-body)", color: "var(--text-secondary)" }}>
          The page you’re looking for doesn’t exist or has moved. Try browsing the prompt library.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <NextLink href="/prompts" className="btn-primary">Browse prompts</NextLink>
          <NextLink href="/categories" style={{ font: "500 14px var(--font-sans)", color: "var(--text-link)", alignSelf: "center" }}>View categories</NextLink>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
