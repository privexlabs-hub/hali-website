"use client";

import { useId, type CSSProperties, type ReactNode } from "react";
import { Field } from "./Field";
import { Icon } from "./Icon";

export type SelectOption = string | { value: string; label: string };

export type SelectProps = {
  id?: string;
  label?: ReactNode;
  help?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  optional?: boolean;
  options?: SelectOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
  style?: CSSProperties;
};

export function Select({
  id,
  label,
  help,
  error,
  required,
  optional,
  options = [],
  value,
  defaultValue,
  placeholder,
  disabled,
  onChange,
  style,
}: SelectProps) {
  const autoId = useId();
  const rid = id || autoId;
  return (
    <Field label={label} htmlFor={rid} help={help} error={error} required={required} optional={optional} style={style}>
      <div style={{ position: "relative" }}>
        <select
          id={rid}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.value)}
          aria-invalid={!!error || undefined}
          style={{
            appearance: "none",
            width: "100%",
            height: 44,
            padding: "0 36px 0 12px",
            border: "1px solid " + (error ? "var(--red-500)" : "var(--border-input)"),
            borderRadius: "var(--radius-control)",
            background: disabled ? "var(--surface-subtle)" : "var(--surface-card)",
            font: "var(--type-body)",
            fontSize: 15,
            color: "var(--text-primary)",
          }}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) =>
            typeof o === "string" ? (
              <option key={o} value={o}>
                {o}
              </option>
            ) : (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ),
          )}
        </select>
        <Icon
          name="chevron-down"
          size={16}
          color="var(--icon-secondary)"
          style={{ position: "absolute", right: 12, top: 14, pointerEvents: "none" }}
        />
      </div>
    </Field>
  );
}
