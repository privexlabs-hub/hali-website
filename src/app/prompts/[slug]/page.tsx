import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { CopyPromptButton } from "@/components/prompts/CopyPromptButton";
import { PromptCard } from "@/components/prompts/PromptCard";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { getCategoryBySlug, getPromptBySlug, getPublishedPrompts, getRelatedPrompts } from "@/lib/prompts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPublishedPrompts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const prompt = getPromptBySlug(slug);
  if (!prompt) return {};
  return {
    title: prompt.title,
    description: prompt.description,
    alternates: { canonical: `/prompts/${prompt.slug}` },
    openGraph: { title: `${prompt.title} | GetHali`, description: prompt.description, url: `/prompts/${prompt.slug}` },
  };
}

export default async function PromptPage({ params }: Props) {
  const { slug } = await params;
  const prompt = getPromptBySlug(slug);
  if (!prompt) notFound();
  const category = getCategoryBySlug(prompt.categorySlug);
  const related = getRelatedPrompts(prompt.relatedSlugs);

  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <SiteHeader />
      <main style={{ maxWidth: 980, margin: "0 auto", padding: "40px var(--gutter) 64px" }}>
        <nav aria-label="Breadcrumb" style={{ font: "13px var(--font-sans)", color: "var(--text-tertiary)", display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
          <NextLink href="/" className="footer-link">Home</NextLink><span>/</span>
          <NextLink href="/prompts" className="footer-link">Prompts</NextLink><span>/</span>
          {category && <><NextLink href={`/categories/${category.slug}`} className="footer-link">{category.name}</NextLink><span>/</span></>}
          <span style={{ color: "var(--text-secondary)" }}>{prompt.title}</span>
        </nav>

        <header style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", font: "500 12px var(--font-sans)" }}>
            {category && <NextLink href={`/categories/${category.slug}`} style={{ padding: "5px 10px", borderRadius: 999, background: "var(--surface-sunken)", color: "var(--text-secondary)", textDecoration: "none" }}>{category.name}</NextLink>}
            <span style={{ padding: "5px 10px", borderRadius: 999, border: "1px solid var(--border-subtle)", color: "var(--text-tertiary)" }}>{prompt.skillLevel}</span>
          </div>
          <h1 style={{ margin: 0, font: "600 clamp(30px,4.5vw,48px)/1.1 var(--font-display)", letterSpacing: "-0.03em" }}>{prompt.title}</h1>
          <p style={{ margin: 0, font: "400 18px/1.7 var(--font-sans)", color: "var(--text-secondary)", maxWidth: 780 }}>{prompt.intro}</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", font: "12px var(--font-sans)", color: "var(--text-tertiary)" }}>
            <span>Works with:</span>
            {prompt.tools.map((t) => <span key={t} style={{ border: "1px solid var(--border-subtle)", borderRadius: 999, padding: "4px 8px", color: "var(--text-secondary)" }}>{t}</span>)}
          </div>
        </header>

        <section style={{ marginBottom: 28 }}>
          <h2 style={h2()}>When to use this prompt</h2>
          <ul style={ul()}>
            {prompt.useCases.map((u) => <li key={u}>{u}</li>)}
          </ul>
        </section>

        <section style={{ marginBottom: 28, border: "1px solid var(--border-default)", borderRadius: 16, background: "var(--surface-card)", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", padding: "14px 18px", borderBottom: "1px solid var(--border-subtle)", flexWrap: "wrap" }}>
            <div>
              <h2 style={{ margin: 0, font: "600 18px var(--font-sans)" }}>The prompt</h2>
              <p style={{ margin: "4px 0 0", font: "13px var(--font-sans)", color: "var(--text-tertiary)" }}>Copy and replace the variables in [BRACKETS].</p>
            </div>
            <CopyPromptButton text={prompt.promptText} />
          </div>
          <pre style={{ margin: 0, padding: 20, overflowX: "auto", whiteSpace: "pre-wrap", font: "14px/1.75 var(--font-geist-mono, ui-monospace, monospace)", color: "var(--text-primary)", background: "var(--surface-sunken)" }}>
            <code>{prompt.promptText}</code>
          </pre>
        </section>

        <section style={{ marginBottom: 28 }}>
          <h2 style={h2()}>Variables to customize</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", font: "14px/1.6 var(--font-sans)" }}>
              <thead>
                <tr>
                  {["Variable", "What to add", "Example"].map((h) => (
                    <th key={h} style={{ textAlign: "left", padding: "10px 12px", borderBottom: "1px solid var(--border-default)", color: "var(--text-tertiary)", fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {prompt.variables.map((v) => (
                  <tr key={v.name}>
                    <td style={td()}><code>{v.name}</code></td>
                    <td style={td()}>{v.description}</td>
                    <td style={td()}>{v.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ marginBottom: 28 }}>
          <h2 style={h2()}>How to use it</h2>
          <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, font: "var(--type-body)", color: "var(--text-secondary)" }}>
            {prompt.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </section>

        <section style={{ marginBottom: 28, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          <div style={panel()}>
            <h2 style={h3()}>Example input</h2>
            <p style={preP()}>{prompt.exampleInput}</p>
          </div>
          <div style={panel()}>
            <h2 style={h3()}>Example output</h2>
            <pre style={{ margin: 0, whiteSpace: "pre-wrap", font: "13px/1.7 var(--font-geist-mono, ui-monospace, monospace)", color: "var(--text-secondary)" }}>{prompt.exampleOutput}</pre>
          </div>
        </section>

        <section style={{ marginBottom: 36 }}>
          <h2 style={h2()}>Tips for better results</h2>
          <ul style={ul()}>
            {prompt.tips.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        {related.length > 0 && (
          <section style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 32 }}>
            <h2 style={h2()}>Related prompts</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
              {related.map((p) => <PromptCard key={p.slug} prompt={p} />)}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function h2(): React.CSSProperties { return { margin: "0 0 12px", font: "600 24px/1.25 var(--font-sans)", letterSpacing: "-0.01em" }; }
function h3(): React.CSSProperties { return { margin: "0 0 10px", font: "600 16px var(--font-sans)" }; }
function ul(): React.CSSProperties { return { margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, font: "var(--type-body)", color: "var(--text-secondary)" }; }
function td(): React.CSSProperties { return { padding: "10px 12px", borderBottom: "1px solid var(--border-subtle)", verticalAlign: "top", color: "var(--text-secondary)" }; }
function panel(): React.CSSProperties { return { border: "1px solid var(--border-default)", borderRadius: 14, background: "var(--surface-card)", padding: 18 }; }
function preP(): React.CSSProperties { return { margin: 0, whiteSpace: "pre-wrap", font: "14px/1.7 var(--font-sans)", color: "var(--text-secondary)" }; }
