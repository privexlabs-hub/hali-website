import type { CSSProperties } from "react";
import { Lede, Overline, SectionTitle } from "./ui";

const STEPS = [
  {
    tag: "01 · solid",
    title: "The agreement",
    body: "Two revision rounds. Logo suite, guidelines, six social templates. Packaging not included.",
    border: "1.5px solid var(--n-700)",
  },
  {
    tag: "02 · dotted",
    title: "The request",
    body: "Arrives in a call, an email, a comment on a PDF — or a WhatsApp at 9pm.",
    border: "1.5px dotted var(--n-500)",
  },
  {
    tag: "03 · dotted",
    title: "The question",
    body: "Is it included? A revision? A fix you owe them? Or genuinely new work?",
    border: "1.5px dotted var(--n-500)",
  },
  {
    tag: "04 · dashed",
    title: "The decision",
    body: "Do it as agreed, ask a question, or propose a priced change the client can accept or decline.",
    border: "1.5px dashed var(--blue-500)",
  },
];

export function Problem() {
  return (
    <section style={{ background: "var(--surface-subtle)", borderBlock: "1px solid var(--border-subtle)" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(56px,8vw,96px) var(--gutter)",
          display: "flex",
          flexDirection: "column",
          gap: 40,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Overline>The everyday problem</Overline>
          <SectionTitle style={{ maxWidth: 820 }}>Most extra work isn&apos;t a dispute. It&apos;s a decision nobody wrote down.</SectionTitle>
          <Lede>
            Not every request is chargeable, and treating clients as adversaries costs more than the work. What breaks is the
            link between what was agreed and what&apos;s being asked for now.
          </Lede>
        </div>
        <ol
          className="h-auto-grid"
          style={{ "--auto-min": "230px", "--auto-gap": "16px", listStyle: "none", margin: 0, padding: 0 } as CSSProperties}
        >
          {STEPS.map((s) => (
            <li
              key={s.tag}
              style={{
                background: "var(--surface-card)",
                border: s.border,
                borderRadius: 12,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <span style={{ font: "var(--type-reference)", color: "var(--text-tertiary)" }}>{s.tag}</span>
              <span style={{ font: "600 18px/1.25 var(--font-display)" }}>{s.title}</span>
              <span style={{ font: "var(--type-body)", color: "var(--text-secondary)" }}>{s.body}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
