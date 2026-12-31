import type { Metadata } from "next";
import NextLink from "next/link";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Lede, Overline, SectionTitle } from "@/components/site/ui";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact GetHali for feedback, prompt suggestions, corrections, or privacy questions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const email = siteConfig.contactEmail;
  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <SiteHeader />
      <main style={{ maxWidth: 860, margin: "0 auto", padding: "48px var(--gutter) 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
          <Overline>Contact</Overline>
          <SectionTitle>Get in touch</SectionTitle>
          <Lede>Have feedback, a correction, a prompt suggestion, or a privacy question? We’d like to hear from you.</Lede>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginBottom: 28 }}>
          <div style={card()}>
            <h2 style={h2()}>Email</h2>
            <p style={p()}><a href={`mailto:${email}`}>{email}</a></p>
            <p style={p()}>We aim to respond within 2–3 business days.</p>
          </div>
          <div style={card()}>
            <h2 style={h2()}>What to contact us about</h2>
            <ul style={ul()}>
              <li>Prompt corrections or improvements</li>
              <li>Suggestions for new categories or prompts</li>
              <li>Website issues or broken links</li>
              <li>Privacy or legal questions</li>
            </ul>
          </div>
        </div>

        <div style={card()}>
          <h2 style={h2()}>Before sending a prompt suggestion</h2>
          <p style={p()}>Please include the task, the AI tool it’s for, and an example of when it should be used. Do not send confidential, personal, or sensitive information. By contacting us, you can expect a reply by email; see our <NextLink href="/privacy-policy">Privacy Policy</NextLink> for how we handle contact information.</p>
          <p style={{ ...p(), marginTop: 14 }}>
            <a className="btn-primary" href={`mailto:${email}?subject=${encodeURIComponent("GetHali feedback")}`}>Email GetHali</a>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function card(): React.CSSProperties { return { border: "1px solid var(--border-default)", borderRadius: 14, background: "var(--surface-card)", padding: 22 }; }
function h2(): React.CSSProperties { return { margin: "0 0 10px", font: "600 20px/1.25 var(--font-sans)", color: "var(--text-primary)" }; }
function p(): React.CSSProperties { return { margin: 0, font: "var(--type-body)", color: "var(--text-secondary)" }; }
function ul(): React.CSSProperties { return { margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, font: "var(--type-body)", color: "var(--text-secondary)" }; }
