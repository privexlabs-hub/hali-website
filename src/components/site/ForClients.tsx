import type { CSSProperties } from "react";
import { Button, ChangeOrderSummary } from "@/components/hali";
import { CheckList, Lede, Overline, SectionTitle } from "./ui";

export function ForClients() {
  return (
    <section id="clients" style={{ background: "var(--n-900)", color: "var(--n-25)", scrollMarginTop: 64 }}>
      <div
        className="h-split"
        style={
          {
            maxWidth: 1200,
            margin: "0 auto",
            padding: "clamp(56px,8vw,112px) var(--gutter)",
            "--split-gap": "40px",
            alignItems: "center",
            boxSizing: "border-box",
          } as CSSProperties
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Overline color="var(--n-400)">For your clients</Overline>
          <SectionTitle style={{ color: "var(--n-25)" }}>Clear for clients. Never confrontational.</SectionTitle>
          <Lede color="var(--n-300)">
            Clients see your brand, not ours. Every proposed change explains why, what it costs and how it affects timing —
            and says plainly that declining is fine.
          </Lede>
          <CheckList
            color="var(--n-200)"
            iconColor="var(--sea-300)"
            items={[
              "No account — secure links from your emails",
              "One place for feedback, by deliverable",
              "Ask a question before deciding",
              "A receipt of every decision they make",
            ]}
          />
        </div>
        <div
          style={{
            background: "var(--surface-page)",
            color: "var(--text-primary)",
            borderRadius: 16,
            padding: "clamp(12px,2vw,20px)",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <ChangeOrderSummary
            audience="client"
            reference="CO-7"
            version={1}
            title="Packaging artwork"
            reason="Packaging artwork isn't part of your current package. Studio North has prepared this so you can decide whether to add it."
            state="awaiting-client"
            baseFee={6000}
            items={[{ label: "Packaging artwork", description: "One pack, front and back", amount: 1200 }]}
            schedule="Delivery moves from 14 Nov to 21 Nov"
            footer={
              <>
                <Button variant="ghost" size="sm">
                  Ask a question
                </Button>
                <Button size="sm">Decline</Button>
                <Button variant="commit" size="sm">
                  Approve change
                </Button>
              </>
            }
          />
          <div style={{ font: "var(--type-reference)", color: "var(--text-tertiary)", padding: "0 4px" }}>
            Illustrative — what Studio North&apos;s client sees
          </div>
        </div>
      </div>
    </section>
  );
}
