import { SectionTitle } from "./ui";

const FAQS = [
  {
    q: "Does Hali decide what's chargeable?",
    a: "No. Hali shows what the agreement says and what the request asks for. You decide — included, a revision, a correction you owe, or a priced change.",
  },
  {
    q: "Do my clients need an account?",
    a: "No. They use secure links from your emails and confirm important decisions with a one-time code sent to their email.",
  },
  {
    q: "Do we have to use Canva?",
    a: "No. Canva is optional per engagement, even per deliverable. Work can arrive as an upload, a link or a note about a printed proof, and the commercial record works the same way.",
  },
  {
    q: "Will it replace my project management or invoicing tool?",
    a: "No. Hali tracks the commercial record — scope, changes, approvals and what's ready to invoice. Keep your task and accounting tools.",
  },
  {
    q: "What about projects already running?",
    a: "Upload the agreement, verify the scope, and start from there. You don't need to start from an enquiry.",
  },
  {
    q: "How much does it cost?",
    a: "Hali is working with a small group of pilot agencies first. Pricing will be published before general launch.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      style={{
        maxWidth: 880,
        margin: "0 auto",
        padding: "clamp(56px,8vw,112px) var(--gutter)",
        display: "flex",
        flexDirection: "column",
        gap: 24,
        scrollMarginTop: 64,
        boxSizing: "border-box",
      }}
    >
      <SectionTitle>Questions agencies ask</SectionTitle>
      <div style={{ borderTop: "1px solid var(--border-default)" }}>
        {FAQS.map((f) => (
          <details key={f.q} style={{ borderBottom: "1px solid var(--border-default)" }}>
            <summary
              style={{
                cursor: "pointer",
                minHeight: 56,
                display: "flex",
                alignItems: "center",
                gap: 12,
                listStyle: "none",
                font: "600 17px/1.35 var(--font-sans)",
                padding: "8px 0",
              }}
            >
              <span style={{ flex: 1 }}>{f.q}</span>
              <i
                className="icon-plus faq-plus"
                aria-hidden="true"
                style={{ fontSize: 18, color: "var(--icon-secondary)", transition: "transform 160ms cubic-bezier(.2,0,0,1)" }}
              />
            </summary>
            <p style={{ margin: "0 0 18px", font: "var(--type-body-client)", color: "var(--text-secondary)", maxWidth: 680 }}>
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
