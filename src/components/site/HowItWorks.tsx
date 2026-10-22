import type { CSSProperties, ReactNode } from "react";
import { CommercialState, DecisionRecord, Money, RevisionRounds, ScopeItem } from "@/components/hali";
import { Lede, Overline, SectionTitle } from "./ui";

type Step = { icon: string; title: string; body: string; demo: ReactNode; demoStyle?: CSSProperties };

const STEPS: Step[] = [
  {
    icon: "file-check",
    title: "Turn the agreement into scope",
    body: "Import your proposal or contract. Hali extracts deliverables, quantities, exclusions and revision rounds. You verify each one before it counts.",
    demo: (
      <ScopeItem name="Brand guidelines" quantity="up to 24 pages" status="needs-review" description="Extracted — confirm page count" />
    ),
  },
  {
    icon: "inbox",
    title: "Log every request against a deliverable",
    body: "Clients send feedback in their portal. Your team logs what comes by email or WhatsApp. Everything lands on the right deliverable and round.",
    demoStyle: { display: "flex", flexDirection: "column", gap: 8 },
    demo: (
      <>
        <RevisionRounds included={2} completed={1} inProgress />
        <div>
          <CommercialState state="under-review" />
        </div>
      </>
    ),
  },
  {
    icon: "scan-search",
    title: "Hali checks it. You decide.",
    body: "Hali compares the request with the verified scope and shows the evidence. It suggests; it never classifies, prices or sends anything on its own.",
    demoStyle: { display: "flex", gap: 6, flexWrap: "wrap" },
    demo: (
      <>
        <CommercialState state="included" size="sm" />
        <CommercialState state="correction" size="sm" />
        <CommercialState state="proposed" size="sm" />
      </>
    ),
  },
  {
    icon: "shield-check",
    title: "Clients approve changes properly",
    body: "A plain-language change order with the fee and delivery impact. The client approves with an email code — no account needed.",
    demo: (
      <DecisionRecord
        decision="approved"
        actor="Tolu Ade"
        record="CO-7 v1"
        time="12 Oct 2026, 14:02"
        method="Verified by email code"
      />
    ),
  },
  {
    icon: "receipt",
    title: "Nothing approved goes unbilled",
    body: "Approved changes move to your billable register: in progress, delivered, ready to invoice. Hali works alongside your accounting tool.",
    demoStyle: { display: "flex", gap: 14, alignItems: "flex-end", flexWrap: "wrap" },
    demo: (
      <>
        <Money amount={1650} size="lg" basis="Ready to invoice" />
        <CommercialState state="ready-to-invoice" size="sm" />
      </>
    ),
  },
];

export function HowItWorks() {
  return (
    <section
      id="how"
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "clamp(56px,8vw,112px) var(--gutter)",
        display: "flex",
        flexDirection: "column",
        gap: 48,
        scrollMarginTop: 64,
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Overline>How it works</Overline>
        <SectionTitle>One record from agreement to invoice.</SectionTitle>
        <Lede>
          Each step feeds the next, so you can always answer: what did they buy, what&apos;s changed, who decides next, and
          what&apos;s it worth.
        </Lede>
      </div>
      <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 16 }}>
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            className="h-split"
            style={
              {
                "--split-gap": "16px 40px",
                alignItems: "center",
                padding: "clamp(20px,3vw,32px)",
                border: "1px solid var(--border-default)",
                borderRadius: 16,
                background: "var(--surface-card)",
              } as CSSProperties
            }
          >
            <div style={{ display: "flex", gap: 16 }}>
              <span
                style={{
                  width: 40,
                  height: 40,
                  flex: "none",
                  borderRadius: 10,
                  background: "var(--sea-50)",
                  color: "var(--sea-700)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 19,
                }}
              >
                <i className={"icon-" + s.icon} aria-hidden="true" />
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ font: "var(--type-reference)", color: "var(--text-tertiary)" }}>Step {i + 1}</span>
                <h3 style={{ margin: 0, font: "600 22px/1.2 var(--font-display)", letterSpacing: "-0.015em" }}>{s.title}</h3>
                <p style={{ margin: 0, font: "var(--type-body-client)", color: "var(--text-secondary)" }}>{s.body}</p>
              </div>
            </div>
            <div aria-hidden="true" style={{ padding: 16, borderRadius: 12, background: "var(--surface-subtle)", ...s.demoStyle }}>
              {s.demo}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
