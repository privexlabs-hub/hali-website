import type { Metadata } from "next";
import NextLink from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How GetHali collects, uses, and protects information, including cookies and advertising disclosures.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main style={main()}>
      <div style={wrap()}>
        <h1 style={h1()}>Privacy Policy</h1>
        <p style={meta()}>Effective date: April 1, 2026</p>
        <p style={p()}>This Privacy Policy explains how {siteConfig.owner} (&quot;we&quot;, &quot;us&quot;) operates GetHali ({siteConfig.url}) and handles information when you visit the site, browse prompts, or contact us.</p>

        <h2 style={h2()}>Information we collect</h2>
        <ul style={ul()}>
          <li><strong>Information you provide:</strong> if you email us, we receive your email address and the contents of your message.</li>
          <li><strong>Usage and device data:</strong> like most websites, our hosting and infrastructure providers may process basic technical data such as IP address, browser type, device information, pages viewed, and timestamps in server logs for security and reliability.</li>
          <li><strong>Cookie data:</strong> we use cookies and similar technologies as described in our <NextLink href="/cookie-policy">Cookie Policy</NextLink>.</li>
        </ul>

        <h2 style={h2()}>How we use information</h2>
        <ul style={ul()}>
          <li>To operate, maintain, and improve the website and prompt library.</li>
          <li>To respond to messages and support requests.</li>
          <li>To understand site usage and performance (where analytics are enabled).</li>
          <li>To display and measure advertising (where advertising cookies are enabled).</li>
          <li>To protect the site against abuse, spam, and security issues.</li>
        </ul>

        <h2 style={h2()}>Google AdSense and advertising</h2>
        <p style={p()}>We may display ads served by Google AdSense. Google and other third-party vendors may use cookies or similar identifiers to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to GetHali and/or other sites on the Internet.</p>
        <p style={p()}>You can learn how Google uses data when you use sites or apps that use Google services at <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">Google&apos;s partner sites policy</a>. You can manage personalized advertising in <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer">Google Ads Settings</a> and learn more at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">aboutads.info</a>.</p>

        <h2 style={h2()}>Cookies and choices</h2>
        <p style={p()}>Strictly necessary cookies may be used to make the site work. Where used, analytics and advertising cookies are optional and can be managed through our cookie choices. You can change your choices at any time using the &ldquo;Cookie settings&rdquo; link in the footer. You can also control cookies through your browser settings.</p>

        <h2 style={h2()}>Third-party services</h2>
        <p style={p()}>We may use third-party providers for hosting, infrastructure, analytics, and advertising. These providers may process information according to their own policies. Our hosting provider may collect standard log data when you access the site.</p>

        <h2 style={h2()}>Data retention</h2>
        <p style={p()}>We keep personal information only as long as needed for the purposes described above. Emails and support messages may be retained as needed to respond and maintain records. Server logs are retained according to provider settings.</p>

        <h2 style={h2()}>Children&apos;s privacy</h2>
        <p style={p()}>GetHali is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe a child has provided personal information, contact us and we will review the request.</p>

        <h2 style={h2()}>Your rights and requests</h2>
        <p style={p()}>Depending on where you live, you may have rights to request access to, correction of, or deletion of personal information you have provided to us. To make a request, contact us at <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p>

        <h2 style={h2()}>Changes to this policy</h2>
        <p style={p()}>We may update this Privacy Policy from time to time. We will post the updated version on this page and update the effective date.</p>

        <h2 style={h2()}>Contact</h2>
        <p style={p()}>{siteConfig.owner}<br />Email: <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a></p>
      </div>
    </main>
  );
}

function main(): React.CSSProperties { return { minHeight: "100vh", background: "var(--surface-page)", color: "var(--text-primary)", padding: "48px var(--gutter) 64px" }; }
function wrap(): React.CSSProperties { return { maxWidth: 860, margin: "0 auto" }; }
function h1(): React.CSSProperties { return { margin: 0, font: "600 clamp(32px,4vw,44px)/1.1 var(--font-display)", letterSpacing: "-0.03em" }; }
function meta(): React.CSSProperties { return { margin: "12px 0 20px", font: "var(--type-supporting)", color: "var(--text-tertiary)" }; }
function h2(): React.CSSProperties { return { margin: "28px 0 10px", font: "600 24px/1.25 var(--font-sans)" }; }
function p(): React.CSSProperties { return { margin: "0 0 14px", font: "var(--type-body)", color: "var(--text-secondary)" }; }
function ul(): React.CSSProperties { return { margin: "0 0 14px", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, font: "var(--type-body)", color: "var(--text-secondary)" }; }
