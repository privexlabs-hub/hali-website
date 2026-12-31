import type { Metadata } from "next";
import NextLink from "next/link";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the GetHali website and prompt library.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <SiteHeader />
      <main style={wrap()}>
        <h1 style={h1()}>Terms of Use</h1>
        <p style={meta()}>Effective date: April 1, 2026</p>
        <p style={p()}>These Terms of Use govern your access to and use of GetHali ({siteConfig.url}), operated by {siteConfig.owner}. By using this website, you agree to these terms.</p>

        <h2 style={h2()}>Use of the site</h2>
        <p style={p()}>GetHali provides an AI prompt library for informational and practical use. You may browse, copy, and adapt prompts for your own lawful purposes. You are responsible for how you use prompts and any output generated from them.</p>

        <h2 style={h2()}>No guarantees</h2>
        <p style={p()}>The site and prompts are provided on an &quot;as is&quot; and &quot;as available&quot; basis. We do not guarantee that prompts will produce accurate, complete, or suitable results for any purpose. You should review and verify AI-generated output before using it.</p>

        <h2 style={h2()}>Intellectual property</h2>
        <p style={p()}>The GetHali website, branding, design, and original prompt library content are owned by or licensed to {siteConfig.owner}, unless otherwise stated. You may not copy, republish, sell, or scrape substantial parts of the site or library without permission, except as allowed by applicable law.</p>

        <h2 style={h2()}>Acceptable use</h2>
        <ul style={ul()}>
          <li>Do not use the site in a way that violates applicable law.</li>
          <li>Do not attempt to disrupt, abuse, or gain unauthorized access to the site.</li>
          <li>Do not use the site to generate or distribute harmful, deceptive, or infringing content.</li>
          <li>Do not misrepresent AI-generated output as verified human advice where verification is required.</li>
        </ul>

        <h2 style={h2()}>Third-party services and links</h2>
        <p style={p()}>GetHali may reference or link to third-party tools and websites, including AI platforms and advertising partners. We are not responsible for third-party services, content, or policies.</p>

        <h2 style={h2()}>Disclaimer</h2>
        <p style={p()}>Our <NextLink href="/disclaimer">Disclaimer</NextLink> explains important limitations about AI outputs and is part of your use of the site.</p>

        <h2 style={h2()}>Limitation of liability</h2>
        <p style={p()}>To the maximum extent permitted by applicable law, {siteConfig.owner} will not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data, profits, or business arising from your use of the site or prompts.</p>

        <h2 style={h2()}>Changes</h2>
        <p style={p()}>We may update these Terms from time to time. Updated terms will be posted on this page with a new effective date.</p>

        <h2 style={h2()}>Contact</h2>
        <p style={p()}>Questions about these Terms: <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a></p>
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
function ul(): React.CSSProperties { return { margin: "0 0 14px", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, font: "var(--type-body)", color: "var(--text-secondary)" }; }
