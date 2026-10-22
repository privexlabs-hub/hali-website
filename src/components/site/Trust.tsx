import type { CSSProperties } from "react";
import { Lede, Overline, SectionTitle } from "./ui";

const LINES = [
  {
    tag: "dotted line",
    title: "Suggested",
    body: "Hali's reading of a request or an extracted clause. Never treated as a fact.",
    border: "1.5px dotted var(--n-500)",
  },
  {
    tag: "dashed line",
    title: "Not yet agreed",
    body: "Drafts and proposals waiting for a decision. Nothing is billable here.",
    border: "1.5px dashed var(--blue-500)",
  },
  {
    tag: "solid line",
    title: "Recorded",
    body: "Verified scope, approvals and deliveries — with who, when, which version and how they confirmed.",
    border: "1.5px solid var(--sea-600)",
  },
];

const PROMISES = [
  { icon: "history", text: "Agreements are versioned, never overwritten" },
  { icon: "badge-check", text: "Approvals bind to the exact version the client saw" },
  { icon: "sparkle", text: "AI suggests and drafts. People decide." },
  { icon: "lock", text: "Each agency's data is isolated" },
  { icon: "banknote", text: "Hali never processes or collects payments" },
  { icon: "file-lock", text: "Files shared for review are frozen copies with fingerprints" },
];

export function Trust() {
  return (
    <section
      id="trust"
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "clamp(56px,8vw,112px) var(--gutter)",
        display: "flex",
        flexDirection: "column",
        gap: 40,
        scrollMarginTop: 64,
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Overline>Trust</Overline>
        <SectionTitle style={{ maxWidth: 820 }}>You can always tell what&apos;s agreed from what&apos;s suggested.</SectionTitle>
        <Lede>
          The line around every record tells you how certain it is. It works in black and white, and it never changes without
          a recorded decision.
        </Lede>
      </div>
      <div className="h-auto-grid" style={{ "--auto-min": "260px" } as CSSProperties}>
        {LINES.map((l) => (
          <div
            key={l.tag}
            style={{ border: l.border, borderRadius: 14, padding: 22, display: "flex", flexDirection: "column", gap: 8 }}
          >
            <span style={{ font: "var(--type-reference)", color: "var(--text-tertiary)" }}>{l.tag}</span>
            <span style={{ font: "600 20px/1.2 var(--font-display)" }}>{l.title}</span>
            <span style={{ font: "var(--type-body)", color: "var(--text-secondary)" }}>{l.body}</span>
          </div>
        ))}
      </div>
      <ul
        className="h-auto-grid"
        style={{ "--auto-min": "260px", "--auto-gap": "16px 24px", listStyle: "none", margin: 0, padding: 0 } as CSSProperties}
      >
        {PROMISES.map((p) => (
          <li key={p.icon} style={{ display: "flex", gap: 12, alignItems: "baseline", font: "var(--type-body-client)" }}>
            <i className={"icon-" + p.icon} aria-hidden="true" style={{ fontSize: 18, color: "var(--icon-secondary)" }} />
            {p.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
