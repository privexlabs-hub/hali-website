import type { CSSProperties } from "react";
import { Icon } from "./Icon";

const D = {
  approved: ["circle-check", "Approved"],
  declined: ["circle-x", "Declined"],
  authorised: ["shield-check", "Authorised"],
  verified: ["shield-check", "Verified"],
  accepted: ["file-check", "Accepted"],
  recorded: ["clipboard-check", "Recorded on behalf of client"],
} as const;

type Condition = string | { text: string; page?: number | string };

export type DecisionRecordProps = {
  decision?: keyof typeof D;
  actor?: string;
  role?: string;
  record?: string;
  time?: string;
  method?: string;
  note?: string;
  onBehalfOf?: string;
  conditions?: Condition[];
  style?: CSSProperties;
};

export function DecisionRecord({
  decision = "approved",
  actor,
  role,
  record,
  time,
  method,
  note,
  onBehalfOf,
  conditions = [],
  style,
}: DecisionRecordProps) {
  const d = D[decision] || D.approved;
  const neg = decision === "declined";
  const overline: CSSProperties = {
    font: "var(--type-overline)",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    color: "var(--text-tertiary)",
    marginBottom: 6,
  };
  return (
    <div
      style={{
        border: "1.5px solid " + (neg ? "var(--n-400)" : "var(--sea-600)"),
        borderRadius: "var(--radius-surface)",
        background: neg ? "var(--surface-subtle)" : "var(--sea-50)",
        padding: "14px 16px",
        display: "grid",
        gridTemplateColumns: "24px 1fr",
        gap: 12,
        ...style,
      }}
    >
      <Icon name={d[0]} size={20} color={neg ? "var(--n-600)" : "var(--sea-600)"} style={{ marginTop: 1 }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ font: "600 15px/1.35 var(--font-sans)", color: neg ? "var(--text-primary)" : "var(--sea-700)" }}>
          {d[1]}
          {record && <span style={{ fontWeight: 500, color: "var(--text-primary)" }}> · {record}</span>}
        </div>
        <div style={{ font: "var(--type-body)" }}>
          {actor}
          {role && <span style={{ color: "var(--text-secondary)" }}> · {role}</span>}
          {onBehalfOf && <span style={{ color: "var(--text-secondary)" }}> · on behalf of {onBehalfOf}</span>}
        </div>
        <div style={{ font: "var(--type-reference)", color: "var(--text-secondary)" }}>
          {time}
          {method && " · " + method}
        </div>
        {note && (
          <div style={{ font: "var(--type-supporting)", color: "var(--text-secondary)", marginTop: 4 }}>
            “{note}”
          </div>
        )}
        {conditions.length > 0 && (
          <div style={{ marginTop: 8, borderTop: "1px solid var(--sea-100)", paddingTop: 8 }}>
            <div style={overline}>
              Approved with {conditions.length} condition{conditions.length > 1 ? "s" : ""} · recorded verbatim
            </div>
            <ol
              style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 4, font: "var(--type-body)" }}
            >
              {conditions.map((c, i) => (
                <li key={i}>
                  “{typeof c === "string" ? c : c.text}”
                  {typeof c !== "string" && c.page && (
                    <span style={{ font: "var(--type-reference)", color: "var(--text-tertiary)" }}> · page {c.page}</span>
                  )}
                </li>
              ))}
            </ol>
            <div style={{ font: "var(--type-supporting)", color: "var(--text-secondary)", marginTop: 6 }}>
              Conditions don&apos;t reopen or change the approved version.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
