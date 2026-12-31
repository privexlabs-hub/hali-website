import type { Metadata } from "next";
import NextLink from "next/link";
import { CookieSettingsButton } from "@/components/site/CookieConsent";
import { DraftNotice } from "../DraftNotice";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Cookie Policy — Hali",
  description: "The cookies Hali uses and how to control them.",
};

const COOKIES = [
  ["hali_session", "Strictly necessary", "Keeps agency members signed in", "Session, up to 30 days", "Hali"],
  ["hali_csrf", "Strictly necessary", "Protects forms from cross-site request forgery", "Session", "Hali"],
  ["hali_client", "Strictly necessary", "Keeps a client's secure project link session", "Up to 24 hours", "Hali"],
  ["hali_consent", "Strictly necessary", "Remembers your cookie choices", "12 months", "Hali"],
  ["hali_prefs", "Functional", "Theme (light or dark) and interface preferences", "12 months", "Hali (local storage)"],
];

export default function CookiesPage() {
  return (
    <>
      <h1>Cookie Policy</h1>
      <p className="meta">Effective 22 October 2026 · Version 1.0 (beta)</p>
      <DraftNotice />
      <p>
        Cookies are small files stored on your device. We use as few as possible.{" "}
        <strong>Only strictly necessary cookies are set without your consent.</strong> Everything else waits until you
        choose “Accept” in our cookie banner, and you can change your mind at any time using “Cookie settings” in the site
        footer.
      </p>

      <h2>Cookies we use</h2>
      <div className="tw">
        <table>
          <thead>
            <tr><th>Name</th><th>Category</th><th>Purpose</th><th>Duration</th><th>Set by</th></tr>
          </thead>
          <tbody>
            {COOKIES.map((c) => (
              <tr key={c[0]}>
                {c.map((v, i) => (
                  <td key={i}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        We don&apos;t use analytics cookies yet. If we add privacy-friendly analytics, we&apos;ll list it here first and
        only set it after you opt in. We do <strong>not</strong> use advertising or cross-site tracking cookies. Agency public pages and client project
        pages set only strictly necessary cookies.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>
          Use “Cookie settings” in the footer to accept or reject analytics cookies. Rejecting is as easy as accepting.
        </li>
        <li>
          You can also block or delete cookies in your browser settings. Blocking strictly necessary cookies will stop sign-in
          from working.
        </li>
      </ul>
      <p>
        <CookieSettingsButton style={{ color: "var(--text-link)", font: "inherit" }} />
      </p>

      <h2>More information</h2>
      <p>
        See our <NextLink href="/legal/privacy">Privacy Policy</NextLink>, or email{" "}
        <a href="mailto:privacy@gethali.xyz">privacy@gethali.xyz</a>.
      </p>
    </>
  );
}
