"use client";

import { useId, type CSSProperties, type ReactNode } from "react";

export type SwitchProps = {
  id?: string;
  label?: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  size?: "sm" | "md";
  style?: CSSProperties;
};

export function Switch({ id, label, description, checked = false, disabled = false, onChange, size = "md", style }: SwitchProps) {
  const autoId = useId();
  const rid = id || autoId;
  const w = size === "sm" ? 32 : 40;
  const hh = size === "sm" ? 18 : 22;
  const k = hh - 6;
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 12, justifyContent: "space-between", minHeight: 24, ...style }}>
      {label && (
        <label
          htmlFor={rid}
          style={{ display: "flex", flexDirection: "column", gap: 2, cursor: disabled ? "not-allowed" : "pointer", flex: 1 }}
        >
          <span style={{ font: "var(--type-body)", color: disabled ? "var(--text-disabled)" : "var(--text-primary)" }}>{label}</span>
          {description && <span style={{ font: "var(--type-supporting)", color: "var(--text-secondary)" }}>{description}</span>}
        </label>
      )}
      <button
        id={rid}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        style={{
          position: "relative",
          width: w,
          height: hh,
          flex: "none",
          borderRadius: hh,
          border: 0,
          padding: 0,
          marginTop: 1,
          cursor: disabled ? "not-allowed" : "pointer",
          background: disabled ? "var(--n-200)" : checked ? "var(--sea-600)" : "var(--n-300)",
          transition: "background var(--duration-fast)",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 3,
            left: checked ? w - k - 3 : 3,
            width: k,
            height: k,
            borderRadius: "50%",
            background: "#FFFFFF",
            boxShadow: "0 1px 2px rgba(0,0,0,.2)",
            transition: "left var(--duration-fast) var(--ease-standard)",
          }}
        />
      </button>
    </div>
  );
}
