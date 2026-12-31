import NextLink from "next/link";
import { PromptCard } from "@/components/prompts/PromptCard";
import { SearchForm } from "@/components/prompts/SearchForm";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Lede, Overline, SectionTitle } from "@/components/site/ui";
import { categories, getPublishedPrompts } from "@/lib/prompts";

const STEPS = [
  { title: "Pick a prompt", text: "Browse by category or search for the task you want help with." },
  { title: "Replace the variables", text: "Fill in the brackets with your context, goal, audience, and details." },
  { title: "Review the result", text: "Use the example as a guide, then edit the AI output before you use it." },
];

export default function Home() {
  const all = getPublishedPrompts();
  const featured = all.slice(0, 6);
  const recent = [...all].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)).slice(0, 4);

  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <a href="#main" className="h-visually-hidden">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section style={{ borderBottom: "1px solid var(--border-subtle)", background: "linear-gradient(180deg, var(--surface-sunken) 0%, var(--surface-page) 100%)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "72px var(--gutter) 56px", display: "flex", flexDirection: "column", gap: 24 }}>
            <Overline>AI prompt library</Overline>
            <h1 style={{ margin: 0, font: "600 clamp(36px,6vw,64px)/1.06 var(--font-display)", letterSpacing: "-0.04em", maxWidth: 860, textWrap: "balance" }}>
              Find the perfect AI prompt. Get better results.
            </h1>
            <Lede color="var(--text-secondary)">
              Discover curated prompts for ChatGPT, Claude, Gemini, Midjourney, and more. Every prompt includes
              context, variables, and a real example so you can adapt it quickly and use it with confidence.
            </Lede>
            <SearchForm action="/search" placeholder="Search prompts for writing, coding, marketing..." />
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", font: "13px var(--font-sans)" }}>
              <span style={{ color: "var(--text-tertiary)" }}>Popular:</span>
              {["ChatGPT", "Claude", "Midjourney", "Marketing", "Coding"].map((t) => (
                <NextLink key={t} href={`/search?q=${encodeURIComponent(t)}`} className="footer-link">{t}</NextLink>
              ))}
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 8, font: "var(--type-supporting)", color: "var(--text-secondary)" }}>
              <span><strong style={{ color: "var(--text-primary)" }}>{all.length}+</strong> curated prompts</span>
              <span><strong style={{ color: "var(--text-primary)" }}>{categories.length}</strong> categories</span>
              <span><strong style={{ color: "var(--text-primary)" }}>Free</strong> to browse and copy</span>
            </div>
          </div>
        </section>

        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "56px var(--gutter)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "end", flexWrap: "wrap", marginBottom: 24 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <Overline>Browse by category</Overline>
              <SectionTitle>Prompts for the tools and tasks you use</SectionTitle>
            </div>
            <NextLink href="/categories" style={{ font: "500 14px var(--font-sans)", color: "var(--text-link)" }}>All categories →</NextLink>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            {categories.map((c) => (
              <NextLink key={c.slug} href={`/categories/${c.slug}`} style={{ textDecoration: "none", border: "1px solid var(--border-default)", borderRadius: 14, background: "var(--surface-card)", padding: 20, display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ font: "500 12px var(--font-sans)", color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: ".06em" }}>{c.tool}</div>
                <div style={{ font: "600 18px/1.3 var(--font-sans)", color: "var(--text-primary)" }}>{c.name}</div>
                <p style={{ margin: 0, font: "14px/1.6 var(--font-sans)", color: "var(--text-secondary)" }}>{c.seoDescription}</p>
              </NextLink>
            ))}
          </div>
        </section>

        <section style={{ borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)", background: "var(--surface-sunken)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "56px var(--gutter)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "end", flexWrap: "wrap", marginBottom: 24 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Overline>Featured prompts</Overline>
                <SectionTitle>Popular prompts to start with</SectionTitle>
              </div>
              <NextLink href="/prompts" style={{ font: "500 14px var(--font-sans)", color: "var(--text-link)" }}>Browse all prompts →</NextLink>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              {featured.map((p) => <PromptCard key={p.slug} prompt={p} />)}
            </div>
          </div>
        </section>

        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "56px var(--gutter)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Overline>How to use a prompt</Overline>
              <SectionTitle>Get better results in three steps</SectionTitle>
              <Lede>Good AI output starts with clear input. Each GetHali prompt gives you a structure you can adapt to your real task.</Lede>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {STEPS.map((s, i) => (
                <div key={s.title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 999, background: "var(--surface-sunken)", border: "1px solid var(--border-default)", display: "grid", placeItems: "center", font: "600 13px var(--font-sans)", color: "var(--text-primary)", flex: "none" }}>{i + 1}</div>
                  <div>
                    <div style={{ font: "600 16px var(--font-sans)", color: "var(--text-primary)" }}>{s.title}</div>
                    <p style={{ margin: "4px 0 0", font: "var(--type-body)", color: "var(--text-secondary)" }}>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ borderTop: "1px solid var(--border-subtle)", background: "var(--surface-sunken)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "56px var(--gutter)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "end", flexWrap: "wrap", marginBottom: 24 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Overline>Recently added</Overline>
                <SectionTitle>Fresh prompts in the library</SectionTitle>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              {recent.map((p) => <PromptCard key={p.slug} prompt={p} />)}
            </div>
          </div>
        </section>

        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "56px var(--gutter)" }}>
          <div style={{ border: "1px solid var(--border-default)", borderRadius: 18, background: "var(--surface-card)", padding: "28px 24px", display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ maxWidth: 700, display: "flex", flexDirection: "column", gap: 8 }}>
              <h2 style={{ margin: 0, font: "600 28px/1.2 var(--font-display)", letterSpacing: "-0.02em" }}>Made to be useful, not just copied</h2>
              <p style={{ margin: 0, font: "var(--type-body)", color: "var(--text-secondary)" }}>
                GetHali prompts are written with clear instructions, practical variables, and example outputs. You can
                use them as a starting point and adapt them to your own workflow. Learn more{" "}
                <NextLink href="/about">about GetHali</NextLink> or <NextLink href="/contact">send feedback</NextLink>.
              </p>
            </div>
            <NextLink href="/prompts" className="btn-primary">Explore all prompts</NextLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
