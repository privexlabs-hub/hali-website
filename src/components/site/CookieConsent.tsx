"use client";

import NextLink from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Button, Switch } from "@/components/hali";
import { CONSENT_UNKNOWN, onOpenCookieSettings, openCookieSettings, parseConsent, saveConsent, useStoredConsent } from "@/lib/consent";

/** Cookie banner: shown until the visitor chooses, and again from "Cookie settings". */
export function CookieConsent() {
  const raw = useStoredConsent();
  const consent = parseConsent(raw);
  const [reopened, setReopened] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      onOpenCookieSettings(() => {
        const current = parseConsent(localStorage.getItem("hali_consent"));
        setAnalytics(current?.analytics ?? false);
        setAdvertising(current?.advertising ?? false);
        setReopened(true);
        requestAnimationFrame(() => ref.current?.focus());
      }),
    [],
  );

  const open = raw !== CONSENT_UNKNOWN && (!consent || reopened);
  if (!open) return null;

  const save = (a: boolean, ads: boolean) => {
    saveConsent({ analytics: a, advertising: ads });
    setReopened(false);
  };

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-label="Cookie choices"
      style={{
        position: "fixed",
        left: "var(--gutter)",
        right: "var(--gutter)",
        bottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
        zIndex: 30,
        maxWidth: 620,
        marginLeft: "auto",
        background: "var(--surface-card)",
        color: "var(--text-primary)",
        border: "1px solid var(--border-default)",
        borderRadius: 14,
        boxShadow: "var(--shadow-overlay)",
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        outline: "none",
      }}
    >
      <div style={{ font: "600 16px var(--font-sans)" }}>Cookie choices</div>
      <p style={{ margin: 0, font: "var(--type-body)", color: "var(--text-secondary)" }}>
        GetHali uses strictly necessary cookies to run this site. With your permission, we may also use analytics
        cookies and advertising cookies, including Google AdSense cookies, to measure usage and show ads. Third-party
        vendors, including Google, may use cookies or similar identifiers. You can accept, reject, or save your choices.
        See our <NextLink href="/cookie-policy">Cookie Policy</NextLink> and{" "}
        <NextLink href="/privacy-policy">Privacy Policy</NextLink>.
      </p>
      <Switch
        label="Analytics"
        description="Helps us understand how the site is used"
        checked={analytics}
        onChange={setAnalytics}
      />
      <Switch
        label="Advertising (Google AdSense)"
        description="Allows advertising cookies used to show and measure ads"
        checked={advertising}
        onChange={setAdvertising}
      />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
        <Button onClick={() => save(false, false)}>Reject non-essential</Button>
        <Button onClick={() => save(analytics, advertising)}>Save choices</Button>
        <Button variant="primary" onClick={() => save(true, true)}>
          Accept all
        </Button>
      </div>
    </div>
  );
}

/** Re-opens the cookie banner. Styled as a link so it sits among footer links. */
export function CookieSettingsButton({ style }: { style?: CSSProperties }) {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className="footer-link"
      style={{
        border: 0,
        background: "none",
        padding: 0,
        font: "inherit",
        textDecoration: "underline",
        textUnderlineOffset: 3,
        cursor: "pointer",
        ...style,
      }}
    >
      Cookie settings
    </button>
  );
}
