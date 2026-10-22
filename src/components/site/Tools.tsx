import type { CSSProperties } from "react";
import { Lede, Overline, SectionTitle } from "./ui";

const TOOLS = [
  { icon: "palette", name: "Canva", body: "Link designs, export each round automatically, deliver final files" },
  { icon: "file-up", name: "Any export", body: "PDF, images or video from Figma, Illustrator or anything else" },
  { icon: "link", name: "Staging links", body: "Sites and prototypes, recorded with release and time" },
  { icon: "globe", name: "Your enquiry page", body: "A branded page and form at gethali.xyz/your-studio" },
];

export function Tools() {
  return (
    <section
      id="tools"
      style={{ background: "var(--surface-subtle)", borderBlock: "1px solid var(--border-subtle)", scrollMarginTop: 64 }}
    >
      <div
        className="h-split"
        style={
          {
            maxWidth: 1200,
            margin: "0 auto",
            padding: "clamp(48px,7vw,88px) var(--gutter)",
            "--split-gap": "32px",
            boxSizing: "border-box",
          } as CSSProperties
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Overline>Works with how you work</Overline>
          <SectionTitle>Keep designing where you design.</SectionTitle>
          <Lede>
            Send work for review from Canva, an upload, a staging link or a photo of a printed proof. Hali keeps the record;
            your tools keep the craft. Your clients never need a Canva seat.
          </Lede>
        </div>
        <div className="h-auto-grid" style={{ "--auto-min": "200px", "--auto-gap": "12px" } as CSSProperties}>
          {TOOLS.map((t) => (
            <div
              key={t.name}
              style={{
                background: "var(--surface-card)",
                border: "1px solid var(--border-default)",
                borderRadius: 12,
                padding: 18,
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <i className={"icon-" + t.icon} aria-hidden="true" style={{ fontSize: 20, color: "var(--icon-secondary)" }} />
              <span style={{ font: "600 16px var(--font-sans)" }}>{t.name}</span>
              <span style={{ font: "var(--type-supporting)", color: "var(--text-secondary)" }}>{t.body}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
