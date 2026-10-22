"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "./Icon";
import { CommercialState, type Audience } from "./CommercialState";
import { RevisionRounds, type RevisionRoundsProps } from "./RevisionRounds";

const LINE = {
  extracted: "1.5px dotted var(--n-500)",
  "needs-review": "1.5px dashed var(--n-400)",
  verified: "1px solid var(--border-default)",
  amended: "1px solid var(--border-default)",
  proposed: "1.5px dashed var(--blue-500)",
};

const STATE_KEY = {
  extracted: "extracted",
  "needs-review": "needs-review",
  verified: "verified",
  amended: "approved",
  proposed: "proposed",
};

export type ScopeStatus = keyof typeof LINE;

export type ScopeItemProps = {
  name: string;
  quantity?: string;
  description?: string;
  includes?: ReactNode[];
  excludes?: ReactNode[];
  revisions?: Omit<RevisionRoundsProps, "audience" | "style">;
  status?: ScopeStatus;
  source?: string;
  addedBy?: string;
  audience?: Audience;
  defaultOpen?: boolean;
  actions?: ReactNode;
  style?: CSSProperties;
};

const overline: CSSProperties = {
  font: "var(--type-overline)",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: "var(--text-tertiary)",
  marginBottom: 6,
};

export function ScopeItem({
  name,
  quantity,
  description,
  includes = [],
  excludes = [],
  revisions,
  status = "verified",
  source,
  addedBy,
  audience = "agency",
  defaultOpen = false,
  actions,
  style,
}: ScopeItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div
      style={{
        border: LINE[status] || LINE.verified,
        borderRadius: "var(--radius-surface)",
        background: status === "proposed" ? "var(--blue-50)" : "var(--surface-card)",
        ...style,
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "14px 16px",
          border: 0,
          background: "none",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <Icon name={open ? "chevron-down" : "chevron-right"} size={16} color="var(--icon-secondary)" />
        <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={{ font: "600 15px/1.3 var(--font-sans)", color: "var(--text-primary)" }}>
            {name}
            {quantity && <span style={{ fontWeight: 400, color: "var(--text-secondary)" }}> · {quantity}</span>}
          </span>
          {description && (
            <span style={{ font: "var(--type-supporting)", color: "var(--text-secondary)" }}>{description}</span>
          )}
        </span>
        {addedBy && (
          <span style={{ font: "var(--type-reference)", color: "var(--text-tertiary)" }}>Added by {addedBy}</span>
        )}
        {(audience === "agency" || status === "proposed") && (
          <CommercialState state={STATE_KEY[status]} size="sm" audience={audience} />
        )}
      </button>
      {open && (
        <div
          style={{
            padding: "0 16px 16px 44px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
            gap: 16,
          }}
        >
          {includes.length > 0 && (
            <div>
              <div style={overline}>Included</div>
              <ul style={{ margin: 0, paddingLeft: 18, font: "var(--type-body)", display: "flex", flexDirection: "column", gap: 3 }}>
                {includes.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
          )}
          {excludes.length > 0 && (
            <div>
              <div style={overline}>Not included</div>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  font: "var(--type-body)",
                  color: "var(--text-secondary)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 3,
                }}
              >
                {excludes.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
          )}
          {revisions && (
            <div>
              <div style={{ ...overline, marginBottom: 8 }}>Revision rounds</div>
              <RevisionRounds {...revisions} audience={audience} />
            </div>
          )}
          {source && (
            <div
              style={{
                gridColumn: "1/-1",
                display: "flex",
                alignItems: "center",
                gap: 6,
                font: "var(--type-reference)",
                color: "var(--text-tertiary)",
              }}
            >
              <Icon name="file-text" size={13} />
              {source}
            </div>
          )}
          {actions && <div style={{ gridColumn: "1/-1", display: "flex", gap: 8, flexWrap: "wrap" }}>{actions}</div>}
        </div>
      )}
    </div>
  );
}
