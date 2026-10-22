import type { CSSProperties, ReactNode } from "react";

// Typography shared by every section, lifted from the design's repeated inline styles.

export function Overline({ children, color = "var(--text-tertiary)" }: { children: ReactNode; color?: string }) {
  return (
    <div style={{ font: "var(--type-overline)", textTransform: "uppercase", letterSpacing: "0.08em", color }}>{children}</div>
  );
}

export function SectionTitle({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <h2
      style={{
        margin: 0,
        font: "600 clamp(28px,4vw,40px)/1.12 var(--font-display)",
        letterSpacing: "-0.025em",
        textWrap: "balance",
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

export function Lede({ children, color = "var(--text-secondary)" }: { children: ReactNode; color?: string }) {
  return (
    <p
      style={{
        margin: 0,
        font: "400 clamp(16px,1.6vw,18px)/1.6 var(--font-sans)",
        color,
        textWrap: "pretty",
        maxWidth: 620,
      }}
    >
      {children}
    </p>
  );
}

export function CheckList({ items, color, iconColor }: { items: string[]; color: string; iconColor: string }) {
  return (
    <ul
      style={{
        margin: 0,
        padding: 0,
        listStyle: "none",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        font: "var(--type-body-client)",
        color,
      }}
    >
      {items.map((t) => (
        <li key={t} style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
          <i className="icon-check" aria-hidden="true" style={{ fontSize: 18, color: iconColor }} />
          {t}
        </li>
      ))}
    </ul>
  );
}
