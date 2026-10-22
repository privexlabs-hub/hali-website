import type { CSSProperties, ReactNode } from "react";
import { COMMERCIAL_STATES, CommercialState, type Audience } from "./CommercialState";
import { formatMoney } from "./Money";
import { VersionTag } from "./VersionTag";

export type ChangeOrderItem = { label: string; description?: string; amount: number };

export type ChangeOrderSummaryProps = {
  reference: string;
  version?: number;
  title: string;
  reason?: string;
  items?: ChangeOrderItem[];
  currency?: string;
  baseFee?: number;
  schedule?: string;
  terms?: ReactNode[];
  state?: string;
  audience?: Audience;
  footer?: ReactNode;
  style?: CSSProperties;
};

const lab: CSSProperties = {
  font: "var(--type-overline)",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: "var(--text-tertiary)",
};

export function ChangeOrderSummary({
  reference,
  version = 1,
  title,
  reason,
  items = [],
  currency = "USD",
  baseFee,
  schedule,
  terms = [],
  state = "draft",
  audience = "agency",
  footer,
  style,
}: ChangeOrderSummaryProps) {
  const total = items.reduce((s, i) => s + (i.amount || 0), 0);
  const fam = COMMERCIAL_STATES[state]?.[0];
  const line =
    fam === "agreed" || fam === "recorded"
      ? "1px solid var(--border-strong)"
      : fam === "closed"
        ? "1px solid var(--border-default)"
        : "1.5px dashed var(--blue-500)";
  const client = audience === "client";
  const cell: CSSProperties = { padding: "10px 0", verticalAlign: "top" };
  const fact: CSSProperties = { background: "var(--surface-subtle)", borderRadius: "var(--radius-control)", padding: "10px 12px" };

  return (
    <article
      style={{
        border: line,
        borderRadius: "var(--radius-surface)",
        background: "var(--surface-card)",
        opacity: fam === "closed" ? 0.85 : 1,
        ...style,
      }}
    >
      <header
        style={{
          padding: "16px 20px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 10,
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={lab}>
            {client ? "Proposed change" : "Change order"} · {reference}
          </div>
          <div style={{ font: client ? "600 22px/1.25 var(--font-display)" : "var(--type-section)", marginTop: 4 }}>
            {title}
          </div>
        </div>
        <VersionTag
          version={version}
          status={state === "superseded" ? "superseded" : state === "draft" ? "draft" : "current"}
        />
        <CommercialState state={state} audience={audience} />
      </header>
      <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: 18 }}>
        {reason && (
          <p style={{ margin: 0, font: client ? "var(--type-body-client)" : "var(--type-body)", textWrap: "pretty" }}>
            {reason}
          </p>
        )}
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            {items.map((it, i) => (
              <tr key={i}>
                <td style={{ ...cell, borderTop: i ? "1px solid var(--border-subtle)" : 0 }}>
                  <div style={{ font: "500 15px/1.35 var(--font-sans)" }}>{it.label}</div>
                  {it.description && (
                    <div style={{ font: "var(--type-supporting)", color: "var(--text-secondary)", marginTop: 2 }}>
                      {it.description}
                    </div>
                  )}
                </td>
                <td
                  style={{
                    ...cell,
                    borderTop: i ? "1px solid var(--border-subtle)" : 0,
                    textAlign: "right",
                    font: "500 15px/1.35 var(--font-sans)",
                    fontVariantNumeric: "tabular-nums",
                    whiteSpace: "nowrap",
                    paddingLeft: 16,
                  }}
                >
                  {formatMoney(it.amount, currency)}
                </td>
              </tr>
            ))}
            <tr>
              <td style={{ padding: "12px 0 0", borderTop: "1px solid var(--border-strong)", font: "600 15px/1.3 var(--font-sans)" }}>
                {client ? "Additional fee for this change" : "Change total"}
              </td>
              <td
                style={{
                  padding: "12px 0 0",
                  borderTop: "1px solid var(--border-strong)",
                  textAlign: "right",
                  font: "600 20px/1.2 var(--font-sans)",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {formatMoney(total, currency)}
              </td>
            </tr>
          </tbody>
        </table>
        {(baseFee != null || schedule) && (
          <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12 }}>
            {baseFee != null && (
              <div style={fact}>
                <dt style={lab}>Project fee</dt>
                <dd style={{ margin: "6px 0 0", font: "var(--type-body)", fontVariantNumeric: "tabular-nums" }}>
                  {formatMoney(baseFee, currency)} agreed →{" "}
                  <strong style={{ fontWeight: 600 }}>{formatMoney(baseFee + total, currency)}</strong> if approved
                </dd>
              </div>
            )}
            {schedule && (
              <div style={fact}>
                <dt style={lab}>Delivery</dt>
                <dd style={{ margin: "6px 0 0", font: "var(--type-body)" }}>{schedule}</dd>
              </div>
            )}
          </dl>
        )}
        {terms.length > 0 && (
          <div>
            <div style={{ ...lab, marginBottom: 6 }}>Terms</div>
            <ul
              style={{
                margin: 0,
                paddingLeft: 18,
                font: "var(--type-supporting)",
                color: "var(--text-secondary)",
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              {terms.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {footer && (
        <footer
          style={{
            padding: "14px 20px",
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            justifyContent: "flex-end",
          }}
        >
          {footer}
        </footer>
      )}
    </article>
  );
}
