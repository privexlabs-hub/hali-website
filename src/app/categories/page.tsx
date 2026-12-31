import type { Metadata } from "next";
import NextLink from "next/link";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Lede, Overline, SectionTitle } from "@/components/site/ui";
import { categories, getPromptsByCategory } from "@/lib/prompts";

export const metadata: Metadata = {
  title: "Prompt Categories",
  description: "Browse AI prompt categories for ChatGPT, Claude, Gemini, Midjourney, writing, marketing, coding, and business.",
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <SiteHeader />
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "48px var(--gutter) 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
          <Overline>Browse by category</Overline>
          <SectionTitle>Prompt categories</SectionTitle>
          <Lede>Find prompts by tool or task. Each category includes practical templates with examples and customization tips.</Lede>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {categories.map((c) => {
            const count = getPromptsByCategory(c.slug).length;
            return (
              <NextLink key={c.slug} href={`/categories/${c.slug}`} style={{ textDecoration: "none", border: "1px solid var(--border-default)", borderRadius: 14, background: "var(--surface-card)", padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                  <span style={{ font: "500 12px var(--font-sans)", color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: ".06em" }}>{c.tool}</span>
                  <span style={{ font: "12px var(--font-sans)", color: "var(--text-tertiary)" }}>{count} prompts</span>
                </div>
                <div style={{ font: "600 22px/1.25 var(--font-sans)", color: "var(--text-primary)" }}>{c.name}</div>
                <p style={{ margin: 0, font: "14px/1.7 var(--font-sans)", color: "var(--text-secondary)" }}>{c.description}</p>
                <span style={{ marginTop: "auto", font: "500 14px var(--font-sans)", color: "var(--text-link)" }}>View category →</span>
              </NextLink>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
