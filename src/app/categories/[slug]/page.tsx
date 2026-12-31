import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { PromptCard } from "@/components/prompts/PromptCard";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { categories, getCategoryBySlug, getPromptsByCategory } from "@/lib/prompts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.seoDescription,
    alternates: { canonical: `/categories/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  const prompts = getPromptsByCategory(category.slug);
  if (prompts.length === 0) notFound();

  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <SiteHeader />
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "40px var(--gutter) 64px" }}>
        <nav aria-label="Breadcrumb" style={{ font: "13px var(--font-sans)", color: "var(--text-tertiary)", display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
          <NextLink href="/" className="footer-link">Home</NextLink><span>/</span>
          <NextLink href="/categories" className="footer-link">Categories</NextLink><span>/</span>
          <span style={{ color: "var(--text-secondary)" }}>{category.name}</span>
        </nav>
        <div style={{ maxWidth: 820, marginBottom: 28 }}>
          <p style={{ margin: "0 0 10px", font: "var(--type-overline)", textTransform: "uppercase", letterSpacing: ".08em", color: "var(--text-tertiary)" }}>Category</p>
          <h1 style={{ margin: 0, font: "600 clamp(30px,4.5vw,48px)/1.1 var(--font-display)", letterSpacing: "-0.03em" }}>{category.name}</h1>
          <p style={{ margin: "14px 0 0", font: "400 17px/1.75 var(--font-sans)", color: "var(--text-secondary)" }}>{category.description}</p>
          <p style={{ margin: "12px 0 0", font: "var(--type-supporting)", color: "var(--text-tertiary)" }}>{prompts.length} prompt{prompts.length === 1 ? "" : "s"} in this category.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {prompts.map((p) => <PromptCard key={p.slug} prompt={p} />)}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
