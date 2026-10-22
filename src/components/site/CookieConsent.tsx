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
  const ref = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      onOpenCookieSettings(() => {
        setAnalytics(parseConsent(localStorage.getItem("hali_consent"))?.analytics ?? false);
        setReopened(true);
        requestAnimationFrame(() => ref.current?.focus());
      }),
    [],
  );

  const open = raw !== CONSENT_UNKNOWN && (!consent || reopened);
  if (!open) return null;

  const save = (a: boolean) => {
    saveConsent(a);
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
        maxWidth: 560,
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
      <div style={{ font: "600 16px var(--font-sans)" }}>Cookies on Hali</div>
      <p style={{ margin: 0, font: "var(--type-body)", color: "var(--text-secondary)" }}>
        Hali uses strictly necessary cookies to run this site. With your permission it would also use privacy-friendly
        analytics to improve it. No advertising cookies. <NextLink href="/legal/cookies">Cookie Policy</NextLink>
      </p>
      <Switch
        label="Analytics"
        description="Aggregate usage of the marketing site"
        checked={analytics}
        onChange={setAnalytics}
      />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
        <Button onClick={() => save(false)}>Reject non-essential</Button>
        <Button onClick={() => save(analytics)}>Save choices</Button>
        <Button variant="primary" onClick={() => save(true)}>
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
