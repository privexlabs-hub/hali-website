import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Important disclaimers about AI prompt outputs, accuracy, and third-party AI tools.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <SiteHeader />
      <main style={wrap()}>
        <h1 style={h1()}>Disclaimer</h1>
        <p style={meta()}>Effective date: April 1, 2026</p>
        <p style={p()}>GetHali provides prompt templates and examples for informational purposes. By using this site, you understand and agree to the following.</p>

        <h2 style={h2()}>AI outputs can be wrong</h2>
        <p style={p()}>AI tools may produce inaccurate, incomplete, outdated, or inappropriate outputs. You are responsible for reviewing, fact-checking, and editing any output before using it.</p>

        <h2 style={h2()}>No professional advice</h2>
        <p style={p()}>Content on GetHali is not legal, medical, financial, tax, or other professional advice. If you need professional advice, consult a qualified professional.</p>

        <h2 style={h2()}>No guarantee of results</h2>
        <p style={p()}>Results vary depending on the AI tool, model version, your input, and context. We do not guarantee that any prompt will produce a particular outcome.</p>

        <h2 style={h2()}>Third-party tools</h2>
        <p style={p()}>GetHali is not affiliated with, endorsed by, or sponsored by OpenAI, Anthropic, Google, Midjourney, or other AI tool providers unless explicitly stated. Product names and trademarks belong to their respective owners.</p>

        <h2 style={h2()}>User responsibility</h2>
        <p style={p()}>Do not paste sensitive, confidential, or personal information into AI tools unless you have the right to do so and understand the tool&apos;s policies. You are responsible for complying with applicable laws and third-party terms when using prompts.</p>

        <h2 style={h2()}>Contact</h2>
        <p style={p()}>Questions: <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a></p>
      </main>
      <SiteFooter />
    </div>
  );
}

function wrap(): React.CSSProperties { return { maxWidth: 860, margin: "0 auto", padding: "48px var(--gutter) 64px" }; }
function h1(): React.CSSProperties { return { margin: 0, font: "600 clamp(32px,4vw,44px)/1.1 var(--font-display)", letterSpacing: "-0.03em" }; }
function meta(): React.CSSProperties { return { margin: "12px 0 20px", font: "var(--type-supporting)", color: "var(--text-tertiary)" }; }
function h2(): React.CSSProperties { return { margin: "28px 0 10px", font: "600 24px/1.25 var(--font-sans)" }; }
function p(): React.CSSProperties { return { margin: "0 0 14px", font: "var(--type-body)", color: "var(--text-secondary)" }; }
