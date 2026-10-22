"use client";

import type { CSSProperties } from "react";
import { Button, CommercialState, Money, ScopeItem } from "@/components/hali";
import { scrollToId } from "@/lib/site-config";
import { Overline } from "./ui";

const card = { background: "var(--surface-card)", borderRadius: 10, padding: "12px 14px" } as const;

export function Hero({ ctaLabel }: { ctaLabel: string }) {
  return (
    <section
      id="top"
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "clamp(48px,8vw,96px) var(--gutter) clamp(40px,6vw,72px)",
        scrollMarginTop: 72,
        boxSizing: "border-box",
      }}
    >
      <div
        className="h-split"
        style={{ "--split-a": "1.05fr", "--split-b": "1fr", "--split-gap": "48px", alignItems: "center" } as CSSProperties}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <Overline>For branding and design agencies</Overline>
          <h1
            style={{
              margin: 0,
              font: "600 clamp(40px,6.4vw,72px)/1.02 var(--font-display)",
              letterSpacing: "-0.035em",
              textWrap: "balance",
            }}
          >
            Know what was agreed. Agree what changes.
          </h1>
          <p
            style={{
              margin: 0,
              font: "400 clamp(16px,1.6vw,18px)/1.6 var(--font-sans)",
              color: "var(--text-secondary)",
              textWrap: "pretty",
              maxWidth: 620,
            }}
          >
            Hali keeps your scope, client requests, change decisions and billing in one record — so extra work is decided
            clearly, delivered properly and never forgotten at invoice time.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Button variant="primary" size="lg" onClick={() => scrollToId("pilot")}>
              {ctaLabel}
            </Button>
            <Button size="lg" iconEnd="arrow-down" onClick={() => scrollToId("how")}>
              See how it works
            </Button>
          </div>
          <div style={{ font: "var(--type-supporting)", color: "var(--text-tertiary)" }}>
            Built for studios of 3–20 people running fixed-fee projects.
          </div>
        </div>

        <div
          role="img"
          aria-label="Example: a request checked against agreed scope"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            padding: "clamp(16px,3vw,28px)",
            borderRadius: 18,
            background: "var(--surface-subtle)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <ScopeItem
            name="Logo suite"
            quantity="3 concepts"
            status="verified"
            revisions={{ included: 2, completed: 2 }}
            source="Proposal v3 · §2.2"
          />
          <div style={{ ...card, border: "1.5px dotted var(--n-500)", display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", font: "var(--type-subsection)" }}>
              <i className="icon-message-square" aria-hidden="true" style={{ fontSize: 15, color: "var(--icon-secondary)" }} />
              Tuesday, via WhatsApp
            </div>
            <div style={{ font: "var(--type-body)" }}>“Can we also get packaging artwork?”</div>
            <div
              style={{ display: "flex", gap: 6, alignItems: "center", font: "var(--type-supporting)", color: "var(--text-secondary)" }}
            >
              <i className="icon-sparkle" aria-hidden="true" style={{ fontSize: 13 }} />
              Hali: not in the agreed scope — may need a change
            </div>
          </div>
          <div
            style={{
              ...card,
              border: "1.5px dashed var(--blue-500)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <div>
              <div style={{ font: "600 15px var(--font-sans)" }}>CO-7 · Packaging artwork</div>
              <div style={{ font: "var(--type-supporting)", color: "var(--text-secondary)" }}>Sent to Tolu for a decision</div>
            </div>
            <Money amount={1200} basis="Proposed" />
          </div>
          <div
            style={{
              ...card,
              background: "var(--sea-50)",
              border: "1.5px solid var(--sea-600)",
              display: "flex",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <i className="icon-circle-check" aria-hidden="true" style={{ fontSize: 18, color: "var(--sea-600)" }} />
            <div style={{ flex: 1, minWidth: 160, font: "600 15px var(--font-sans)", color: "var(--sea-700)" }}>
              Approved · added to billable work
            </div>
            <CommercialState state="ready-to-invoice" size="sm" />
          </div>
          <div style={{ font: "var(--type-reference)", color: "var(--text-tertiary)" }}>Illustrative example</div>
        </div>
      </div>
    </section>
  );
}
