import type { Metadata } from "next";
import NextLink from "next/link";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CookieSettingsButton } from "@/components/site/CookieConsent";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How GetHali uses cookies and similar technologies, including Google AdSense advertising cookies.",
  alternates: { canonical: "/cookie-policy" },
};

const ROWS = [
  ["hali_consent", "Strictly necessary", "Stores your cookie choices", "12 months", "GetHali"],
  ["hali_mk_theme", "Functional", "Remembers light/dark theme preference", "12 months", "GetHali (local storage)"],
  ["Google AdSense cookies (when enabled)", "Advertising", "Used by Google to serve, measure, and personalize or limit ads depending on settings and consent", "Varies by Google", "Google / third-party vendors"],
  ["Analytics cookies (if enabled)", "Analytics", "Helps measure site usage and improve content", "Varies", "GetHali / analytics provider"],
];

export default function CookiePolicyPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)" }}>
      <SiteHeader />
      <main style={wrap()}>
        <h1 style={h1()}>Cookie Policy</h1>
        <p style={meta()}>Effective date: April 1, 2026</p>
        <p style={p()}>This Cookie Policy explains how GetHali ({siteConfig.url}) uses cookies and similar technologies.</p>

        <h2 style={h2()}>What are cookies</h2>
        <p style={p()}>Cookies are small files stored on your device. Similar technologies include local storage and identifiers used by third-party vendors.</p>

        <h2 style={h2()}>How we use cookies</h2>
        <ul style={ul()}>
          <li><strong>Strictly necessary:</strong> required for the site to function and remember your cookie choices.</li>
          <li><strong>Functional:</strong> remember preferences such as theme.</li>
          <li><strong>Analytics (optional):</strong> help us understand how visitors use the site so we can improve it.</li>
          <li><strong>Advertising (optional):</strong> used by Google AdSense and its partners to show and measure ads. Depending on your settings and location, ads may be personalized or non-personalized.</li>
        </ul>

        <h2 style={h2()}>Cookie table</h2>
        <div style={{ overflowX: "auto", marginBottom: 14 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", font: "14px/1.6 var(--font-sans)" }}>
            <thead><tr>{["Name", "Category", "Purpose", "Duration", "Provider"].map((h) => <th key={h} style={th()}>{h}</th>)}</tr></thead>
            <tbody>
              {ROWS.map((r) => <tr key={r[0]}>{r.map((v, i) => <td key={i} style={td()}>{v}</td>)}</tr>)}
            </tbody>
          </table>
        </div>

        <h2 style={h2()}>Your choices</h2>
        <p style={p()}>You can accept, reject, or save cookie choices in our cookie banner. You can reopen your choices at any time:</p>
        <p style={p()}><CookieSettingsButton style={{ color: "var(--text-link)", font: "inherit" }} /></p>
        <p style={p()}>You can also control cookies in your browser settings. Blocking some cookies may affect site functionality.</p>

        <h2 style={h2()}>Google advertising</h2>
        <p style={p()}>Third-party vendors, including Google, may use cookies to serve ads based on prior visits to this or other websites. You can learn more at <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer">Google advertising policies</a> and manage ad personalization at <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer">Google Ads Settings</a>.</p>

        <h2 style={h2()}>More information</h2>
        <p style={p()}>See our <NextLink href="/privacy-policy">Privacy Policy</NextLink> or contact <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p>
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
function th(): React.CSSProperties { return { textAlign: "left", padding: "10px 12px", borderBottom: "1px solid var(--border-default)", color: "var(--text-tertiary)" }; }
function td(): React.CSSProperties { return { padding: "10px 12px", borderBottom: "1px solid var(--border-subtle)", verticalAlign: "top", color: "var(--text-secondary)" }; }
