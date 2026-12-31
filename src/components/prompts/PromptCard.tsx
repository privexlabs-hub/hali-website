import NextLink from "next/link";
import type { Prompt } from "@/lib/prompts";
import { getCategoryBySlug } from "@/lib/prompts";

export function PromptCard({ prompt }: { prompt: Prompt }) {
  const category = getCategoryBySlug(prompt.categorySlug);
  return (
    <article style={{ border: "1px solid var(--border-default)", borderRadius: 14, background: "var(--surface-card)", padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", font: "500 12px var(--font-sans)", color: "var(--text-tertiary)" }}>
        <span style={{ padding: "4px 8px", borderRadius: 999, background: "var(--surface-sunken)", color: "var(--text-secondary)" }}>{category?.name ?? prompt.categorySlug}</span>
        <span>{prompt.skillLevel}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <h3 style={{ margin: 0, font: "600 20px/1.25 var(--font-sans)", letterSpacing: "-0.01em" }}>
          <NextLink href={`/prompts/${prompt.slug}`} style={{ color: "var(--text-primary)", textDecoration: "none" }}>
            {prompt.title}
          </NextLink>
        </h3>
        <p style={{ margin: 0, font: "var(--type-body)", color: "var(--text-secondary)" }}>{prompt.excerpt}</p>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: "auto", font: "12px var(--font-sans)", color: "var(--text-tertiary)" }}>
        {prompt.tools.slice(0, 3).map((t) => (
          <span key={t} style={{ border: "1px solid var(--border-subtle)", borderRadius: 999, padding: "4px 8px" }}>{t}</span>
        ))}
      </div>
      <NextLink href={`/prompts/${prompt.slug}`} style={{ font: "500 14px var(--font-sans)", color: "var(--text-link)" }}>
        View prompt →
      </NextLink>
    </article>
  );
}
