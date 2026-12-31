import type { Metadata } from "next";
import NextLink from "next/link";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Lede, Overline, SectionTitle } from "@/components/site/ui";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: "Learn what GetHali is, who it is for, and how we curate practical AI prompts.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <SiteHeader />
      <main style={{ maxWidth: 860, margin: "0 auto", padding: "48px var(--gutter) 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
          <Overline>About GetHali</Overline>
          <SectionTitle>A prompt library built to be useful</SectionTitle>
          <Lede>
            GetHali helps people find AI prompts they can actually use. Instead of dumping copy-paste text, we focus
            on prompts with context, clear variables, and examples.
          </Lede>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28, font: "var(--type-body)", color: "var(--text-secondary)" }}>
          <section>
            <h2 style={h2()}>What GetHali is</h2>
            <p style={p()}>GetHali is a curated AI prompt library for common real-world tasks: writing, research, marketing, coding, career work, and image generation. Each prompt is designed to be adapted to your situation, not used blindly.</p>
          </section>
          <section>
            <h2 style={h2()}>Who it is for</h2>
            <p style={p()}>GetHali is for creators, marketers, students, developers, founders, and teams who use AI tools and want better starting points. If you have ever typed a vague prompt and gotten a vague answer, this library is for you.</p>
          </section>
          <section>
            <h2 style={h2()}>How we approach prompts</h2>
            <ul style={ul()}>
              <li><strong style={{ color: "var(--text-primary)" }}>Practical structure.</strong> Prompts include role, context, variables, and expected output.</li>
              <li><strong style={{ color: "var(--text-primary)" }}>Real examples.</strong> We show example inputs and outputs so you can see how to use a prompt.</li>
              <li><strong style={{ color: "var(--text-primary)" }}>Customization first.</strong> Variables make it clear what to replace before you run a prompt.</li>
              <li><strong style={{ color: "var(--text-primary)" }}>Honest use.</strong> AI outputs can be wrong or incomplete. We encourage review before use.</li>
            </ul>
          </section>
          <section>
            <h2 style={h2()}>What we do not promise</h2>
            <p style={p()}>GetHali does not guarantee specific results from any AI tool. Outputs depend on the tool, model, your input, and the context you provide. Always review important content before publishing, sending, or making decisions. See our <NextLink href="/disclaimer">Disclaimer</NextLink>.</p>
          </section>
          <section>
            <h2 style={h2()}>Who runs GetHali</h2>
            <p style={p()}>GetHali is operated by {siteConfig.owner}. If you have feedback, corrections, or a prompt suggestion, contact us at <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function h2(): React.CSSProperties { return { margin: "0 0 10px", font: "600 24px/1.25 var(--font-sans)", color: "var(--text-primary)" }; }
function p(): React.CSSProperties { return { margin: 0 }; }
function ul(): React.CSSProperties { return { margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10 }; }
