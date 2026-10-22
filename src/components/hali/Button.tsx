"use client";

import { useState, type CSSProperties, type MouseEventHandler, type ReactNode } from "react";
import { Icon } from "./Icon";

const V = {
  primary: {
    bg: "var(--action-primary-bg)",
    hov: "var(--action-primary-bg-hover)",
    prs: "var(--action-primary-bg-pressed)",
    fg: "var(--action-primary-fg)",
    bd: "transparent",
  },
  secondary: {
    bg: "var(--action-secondary-bg)",
    hov: "var(--action-secondary-bg-hover)",
    prs: "var(--action-secondary-bg-pressed)",
    fg: "var(--text-primary)",
    bd: "var(--action-secondary-border)",
  },
  ghost: {
    bg: "transparent",
    hov: "var(--action-ghost-bg-hover)",
    prs: "var(--action-ghost-bg-pressed)",
    fg: "var(--text-primary)",
    bd: "transparent",
  },
  commit: {
    bg: "var(--action-commit-bg)",
    hov: "var(--action-commit-bg-hover)",
    prs: "var(--action-commit-bg-pressed)",
    fg: "var(--action-commit-fg)",
    bd: "transparent",
  },
  danger: {
    bg: "var(--action-danger-bg)",
    hov: "var(--action-danger-bg-hover)",
    prs: "var(--action-danger-bg-pressed)",
    fg: "var(--action-danger-fg)",
    bd: "transparent",
  },
};

const S = {
  sm: { h: 32, px: 12, fs: 13, ic: 15 },
  md: { h: 40, px: 16, fs: 14, ic: 16 },
  lg: { h: 48, px: 20, fs: 16, ic: 18 },
};

export type ButtonVariant = keyof typeof V;
export type ButtonSize = keyof typeof S;

export type ButtonProps = {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconStart?: string;
  iconEnd?: string;
  loading?: boolean;
  success?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  title?: string;
  ariaLabel?: string;
  forceState?: "default" | "hover" | "pressed" | "focus";
  style?: CSSProperties;
};

export function Button({
  children,
  variant = "secondary",
  size = "md",
  iconStart,
  iconEnd,
  loading = false,
  success = false,
  disabled = false,
  fullWidth = false,
  type = "button",
  onClick,
  title,
  ariaLabel,
  forceState,
  style,
}: ButtonProps) {
  const [h, setH] = useState(false);
  const [p, setP] = useState(false);
  const [f, setF] = useState(false);
  const v = V[variant] || V.secondary;
  const s = S[size] || S.md;
  const off = disabled || loading;
  const st = forceState || (p ? "pressed" : h ? "hover" : "default");
  const bg = off
    ? variant === "ghost"
      ? "transparent"
      : "var(--surface-sunken)"
    : st === "pressed"
      ? v.prs
      : st === "hover"
        ? v.hov
        : v.bg;
  const focus = forceState === "focus" || f;

  return (
    <button
      type={type}
      // Loading blocks clicks and submits without dropping focus via `disabled`.
      onClick={off ? (type === "submit" ? (e) => e.preventDefault() : undefined) : onClick}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      title={title}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => {
        setH(false);
        setP(false);
      }}
      onMouseDown={() => setP(true)}
      onMouseUp={() => setP(false)}
      onFocus={(e) => {
        if (e.target.matches?.(":focus-visible")) setF(true);
      }}
      onBlur={() => setF(false)}
      style={{
        display: fullWidth ? "flex" : "inline-flex",
        width: fullWidth ? "100%" : undefined,
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        minHeight: s.h,
        padding: "0 " + s.px + "px",
        borderRadius: "var(--radius-control)",
        border: "1px solid " + (off && variant !== "ghost" ? "var(--border-default)" : v.bd),
        background: bg,
        color: off ? "var(--text-disabled)" : v.fg,
        font: "500 " + s.fs + "px/1.2 var(--font-sans)",
        cursor: off ? "not-allowed" : "pointer",
        transition: "background var(--duration-fast) var(--ease-standard)",
        whiteSpace: "nowrap",
        outline: "none",
        boxShadow: focus ? "var(--focus-ring)" : "none",
        ...style,
      }}
    >
      {loading ? (
        <span
          aria-hidden="true"
          style={{
            width: s.ic - 2,
            height: s.ic - 2,
            border: "2px solid currentColor",
            borderRightColor: "transparent",
            borderRadius: "50%",
            animation: "hali-spin .8s linear infinite",
            flex: "none",
          }}
        />
      ) : success ? (
        <Icon name="check" size={s.ic} />
      ) : (
        iconStart && <Icon name={iconStart} size={s.ic} />
      )}
      <span>{children}</span>
      {iconEnd && !loading && !success && <Icon name={iconEnd} size={s.ic} />}
    </button>
  );
}
