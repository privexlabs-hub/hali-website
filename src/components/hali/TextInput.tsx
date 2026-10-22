"use client";

import {
  useId,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEventHandler,
  type ReactNode,
} from "react";
import { Field } from "./Field";
import { Icon } from "./Icon";

type Fieldish = HTMLInputElement | HTMLTextAreaElement;

export type TextInputProps = {
  id?: string;
  label?: ReactNode;
  help?: ReactNode;
  error?: ReactNode;
  valid?: boolean;
  required?: boolean;
  optional?: boolean;
  multiline?: boolean;
  rows?: number;
  prefix?: ReactNode;
  suffix?: ReactNode;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  readOnly?: boolean;
  onChange?: (value: string, event: ChangeEvent<Fieldish>) => void;
  onKeyDown?: KeyboardEventHandler<Fieldish>;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  forceState?: "default" | "hover" | "focus";
  maxLength?: number;
  style?: CSSProperties;
};

export function TextInput({
  id,
  label,
  help,
  error,
  valid = false,
  required,
  optional,
  multiline = false,
  rows = 4,
  prefix,
  suffix,
  value,
  defaultValue,
  placeholder,
  type = "text",
  disabled,
  readOnly,
  onChange,
  onKeyDown,
  inputMode,
  autoComplete,
  forceState,
  maxLength,
  style,
}: TextInputProps) {
  const [f, setF] = useState(false);
  const [h, setH] = useState(false);
  const autoId = useId();
  const rid = id || autoId;
  const st = forceState || (f ? "focus" : h ? "hover" : "default");
  const bd = error
    ? "var(--red-500)"
    : st === "focus"
      ? "var(--border-focus)"
      : st === "hover"
        ? "var(--border-input-hover)"
        : "var(--border-input)";

  const common = {
    id: rid,
    value,
    defaultValue,
    placeholder,
    disabled,
    readOnly,
    maxLength,
    autoComplete,
    onKeyDown,
    onChange: (e: ChangeEvent<Fieldish>) => onChange?.(e.target.value, e),
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    "aria-invalid": !!error || undefined,
    "aria-describedby": [help && rid + "-help", error && rid + "-error"].filter(Boolean).join(" ") || undefined,
    "aria-required": required || undefined,
    style: {
      flex: 1,
      minWidth: 0,
      width: "100%",
      border: 0,
      outline: "none",
      background: "transparent",
      font: "var(--type-body)",
      fontSize: 16,
      color: disabled ? "var(--text-disabled)" : "var(--text-primary)",
      padding: multiline ? "10px 12px" : "0 12px",
      height: multiline ? undefined : "100%",
      resize: multiline ? "vertical" : undefined,
      fontVariantNumeric: prefix ? "tabular-nums" : undefined,
    } satisfies CSSProperties,
  };

  return (
    <Field
      label={label}
      htmlFor={rid}
      help={help}
      error={error}
      required={required}
      optional={optional}
      style={{ minWidth: 0, ...style }}
    >
      <div
        onMouseEnter={() => setH(true)}
        onMouseLeave={() => setH(false)}
        style={{
          display: "flex",
          minWidth: 0,
          alignItems: multiline ? "stretch" : "center",
          minHeight: multiline ? undefined : "var(--size-input-height)",
          border: "1px solid " + bd,
          borderRadius: "var(--radius-control)",
          background: disabled || readOnly ? "var(--surface-subtle)" : "var(--surface-card)",
          boxShadow: st === "focus" ? "0 0 0 3px " + (error ? "var(--red-100)" : "var(--n-100)") : "none",
          transition: "box-shadow var(--duration-fast),border-color var(--duration-fast)",
        }}
      >
        {prefix && <span style={{ paddingLeft: 12, color: "var(--text-secondary)", font: "var(--type-body)" }}>{prefix}</span>}
        {multiline ? <textarea rows={rows} {...common} /> : <input type={type} inputMode={inputMode} {...common} />}
        {valid && !error && (
          <Icon name="check" size={16} color="var(--success-icon)" label="Looks good" style={{ marginRight: 10 }} />
        )}
        {suffix && (
          <span style={{ paddingRight: 12, color: "var(--text-secondary)", font: "var(--type-supporting)" }}>{suffix}</span>
        )}
      </div>
    </Field>
  );
}
