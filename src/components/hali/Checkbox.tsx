"use client";

import { useId, type CSSProperties, type ReactNode } from "react";

export type CheckboxProps = {
  id?: string;
  label: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  style?: CSSProperties;
};

export function Checkbox({ id, label, description, checked, defaultChecked, disabled, onChange, style }: CheckboxProps) {
  const autoId = useId();
  const rid = id || autoId;
  return (
    <label
      htmlFor={rid}
      style={{
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        cursor: disabled ? "not-allowed" : "pointer",
        minHeight: 24,
        ...style,
      }}
    >
      <input
        id={rid}
        type="checkbox"
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        style={{ width: 18, height: 18, margin: "2px 0 0", accentColor: "var(--n-900)", flex: "none" }}
      />
      <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ font: "var(--type-body)", color: disabled ? "var(--text-disabled)" : "var(--text-primary)" }}>{label}</span>
        {description && <span style={{ font: "var(--type-supporting)", color: "var(--text-secondary)" }}>{description}</span>}
      </span>
    </label>
  );
}
