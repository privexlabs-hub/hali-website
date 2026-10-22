import type { CSSProperties, ReactNode } from "react";
import { Icon } from "./Icon";

export type FieldProps = {
  label?: ReactNode;
  htmlFor?: string;
  required?: boolean;
  optional?: boolean;
  help?: ReactNode;
  error?: ReactNode;
  children?: ReactNode;
  style?: CSSProperties;
};

export function Field({ label, htmlFor, required = false, optional = false, help, error, children, style }: FieldProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, ...style }}>
      {label && (
        <label
          htmlFor={htmlFor}
          style={{ font: "var(--type-label)", color: "var(--text-primary)", display: "flex", gap: 6, alignItems: "baseline" }}
        >
          {label}
          {optional && <span style={{ font: "var(--type-supporting)", color: "var(--text-tertiary)" }}>Optional</span>}
          {required && (
            <span aria-hidden="true" style={{ color: "var(--text-tertiary)" }}>
              Required
            </span>
          )}
        </label>
      )}
      {help && (
        <div
          id={htmlFor ? htmlFor + "-help" : undefined}
          style={{ font: "var(--type-supporting)", color: "var(--text-secondary)", marginTop: -2 }}
        >
          {help}
        </div>
      )}
      {children}
      {error && (
        <div
          id={htmlFor ? htmlFor + "-error" : undefined}
          role="alert"
          style={{ display: "flex", gap: 6, alignItems: "flex-start", font: "var(--type-supporting)", color: "var(--error-fg)" }}
        >
          <Icon name="circle-alert" size={14} style={{ marginTop: 2 }} />
          {error}
        </div>
      )}
    </div>
  );
}
