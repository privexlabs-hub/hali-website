import type { CSSProperties, ReactNode } from "react";
import { Icon } from "./Icon";

const T = {
  info: { i: "info", p: "info" },
  attention: { i: "circle-dot", p: "attention" },
  error: { i: "circle-alert", p: "error" },
  success: { i: "circle-check", p: "success" },
  neutral: { i: "info", p: null },
} as const;

export type AlertProps = {
  tone?: keyof typeof T;
  title?: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
  style?: CSSProperties;
};

/** Operation feedback (never commercial state). */
export function Alert({ tone = "info", title, children, action, onDismiss, style }: AlertProps) {
  const t = T[tone] || T.info;
  const p = t.p;
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      style={{
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        padding: "12px 14px",
        borderRadius: "var(--radius-surface)",
        border: "1px solid " + (p ? "var(--" + p + "-border)" : "var(--border-default)"),
        background: p ? "var(--" + p + "-bg)" : "var(--surface-subtle)",
        ...style,
      }}
    >
      <Icon name={t.i} size={18} color={p ? "var(--" + p + "-icon)" : "var(--icon-secondary)"} style={{ marginTop: 1 }} />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
        {title && (
          <div style={{ font: "var(--type-subsection)", color: p ? "var(--" + p + "-fg)" : "var(--text-primary)" }}>{title}</div>
        )}
        {children && <div style={{ font: "var(--type-body)", color: "var(--text-primary)" }}>{children}</div>}
        {action && <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" }}>{action}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          style={{
            border: 0,
            background: "none",
            cursor: "pointer",
            color: "var(--icon-secondary)",
            width: 28,
            height: 28,
            display: "grid",
            placeItems: "center",
          }}
        >
          <Icon name="x" size={16} />
        </button>
      )}
    </div>
  );
}
