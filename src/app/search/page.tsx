import type { Metadata } from "next";
import NextLink from "next/link";
import { PromptCard } from "@/components/prompts/PromptCard";
import { SearchForm } from "@/components/prompts/SearchForm";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Lede, Overline, SectionTitle } from "@/components/site/ui";
import { searchPrompts } from "@/lib/prompts";

type Props = { searchParams: Promise<{ q?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q } = await searchParams;
  const hasQuery = Boolean((q || "").trim());
  return {
    title: hasQuery ? `Search: ${q}` : "Search Prompts",
    description: "Search the GetHali prompt library for AI prompts by task, tool, or keyword.",
    alternates: { canonical: "/search" },
    robots: hasQuery ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = searchPrompts(query);

  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <SiteHeader />
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "48px var(--gutter) 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
          <Overline>Search</Overline>
          <SectionTitle>Search prompts</SectionTitle>
          <Lede>Find prompts by task, tool, or keyword. Try “email”, “Midjourney”, “SEO”, or “debug”.</Lede>
          <SearchForm action="/search" defaultValue={query} />
        </div>

        {query ? (
          <>
            <p style={{ margin: "0 0 18px", font: "var(--type-supporting)", color: "var(--text-secondary)" }}>
              {results.length} result{results.length === 1 ? "" : "s"} for “{query}”.
            </p>
            {results.length > 0 ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
                {results.map((p) => <PromptCard key={p.slug} prompt={p} />)}
              </div>
            ) : (
              <div style={{ border: "1px solid var(--border-default)", borderRadius: 14, padding: 24, background: "var(--surface-card)" }}>
                <p style={{ margin: 0, font: "var(--type-body)", color: "var(--text-secondary)" }}>
                  No prompts matched “{query}”. Try a different keyword or <NextLink href="/prompts">browse all prompts</NextLink>.
                </p>
              </div>
            )}
          </>
        ) : (
          <p style={{ margin: 0, font: "var(--type-body)", color: "var(--text-secondary)" }}>
            Enter a search term to see matching prompts, or <NextLink href="/prompts">browse all prompts</NextLink>.
          </p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
