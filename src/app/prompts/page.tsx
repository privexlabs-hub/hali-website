import type { Metadata } from "next";
import NextLink from "next/link";
import { PromptCard } from "@/components/prompts/PromptCard";
import { SearchForm } from "@/components/prompts/SearchForm";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Lede, Overline, SectionTitle } from "@/components/site/ui";
import { categories, getPublishedPrompts } from "@/lib/prompts";

export const metadata: Metadata = {
  title: "AI Prompts",
  description: "Browse curated AI prompts for ChatGPT, Claude, Gemini, Midjourney, writing, marketing, coding, and more.",
  alternates: { canonical: "/prompts" },
};

type Props = { searchParams: Promise<{ category?: string; tool?: string; q?: string }> };

export default async function PromptsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = (sp.q || "").trim().toLowerCase();
  const category = sp.category || "";
  const tool = sp.tool || "";
  const all = getPublishedPrompts();
  const tools = Array.from(new Set(all.flatMap((p) => p.tools))).sort();
  const filtered = all.filter((p) => {
    if (category && p.categorySlug !== category) return false;
    if (tool && !p.tools.includes(tool)) return false;
    if (q) {
      const hay = [p.title, p.description, p.excerpt, ...p.tools, ...p.useCases].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <SiteHeader />
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "48px var(--gutter) 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
          <Overline>Prompt library</Overline>
          <SectionTitle>All AI prompts</SectionTitle>
          <Lede>Browse practical prompts you can copy, customize, and use right away. Filter by category or tool to find what fits your task.</Lede>
          <SearchForm action="/prompts" defaultValue={sp.q || ""} placeholder="Search by task, tool, or keyword..." />
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
          <NextLink href="/prompts" style={chip(!category && !tool)}>All</NextLink>
          {categories.map((c) => (
            <NextLink key={c.slug} href={`/prompts?category=${encodeURIComponent(c.slug)}${tool ? `&tool=${encodeURIComponent(tool)}` : ""}${q ? `&q=${encodeURIComponent(q)}` : ""}`} style={chip(category === c.slug)}>
              {c.name.replace(" Prompts", "")}
            </NextLink>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24, alignItems: "center" }}>
          <span style={{ font: "12px var(--font-sans)", color: "var(--text-tertiary)" }}>Tool:</span>
          <NextLink href={`/prompts${category ? `?category=${encodeURIComponent(category)}` : ""}${q ? `${category ? "&" : "?"}q=${encodeURIComponent(q)}` : ""}`} style={chip(!tool)}>Any</NextLink>
          {tools.map((t) => (
            <NextLink key={t} href={`/prompts?${category ? `category=${encodeURIComponent(category)}&` : ""}tool=${encodeURIComponent(t)}${q ? `&q=${encodeURIComponent(q)}` : ""}`} style={chip(tool === t)}>{t}</NextLink>
          ))}
        </div>

        <p style={{ margin: "0 0 18px", font: "var(--type-supporting)", color: "var(--text-secondary)" }}>
          Showing {filtered.length} prompt{filtered.length === 1 ? "" : "s"}
          {category ? ` in ${categories.find((c) => c.slug === category)?.name ?? category}` : ""}
          {tool ? ` for ${tool}` : ""}
          {q ? ` matching “${sp.q}”` : ""}.
        </p>

        {filtered.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {filtered.map((p) => <PromptCard key={p.slug} prompt={p} />)}
          </div>
        ) : (
          <div style={{ border: "1px solid var(--border-default)", borderRadius: 14, padding: 24, background: "var(--surface-card)" }}>
            <p style={{ margin: 0, font: "var(--type-body)", color: "var(--text-secondary)" }}>
              No prompts found for this filter. Try <NextLink href="/prompts">all prompts</NextLink> or{" "}
              <NextLink href="/categories">browse categories</NextLink>.
            </p>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function chip(active: boolean): React.CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 34,
    padding: "0 12px",
    borderRadius: 999,
    border: "1px solid var(--border-default)",
    background: active ? "var(--action-primary-bg)" : "var(--surface-card)",
    color: active ? "var(--action-primary-fg)" : "var(--text-secondary)",
    font: "500 13px var(--font-sans)",
    textDecoration: "none",
  };
}
