import type { CSSProperties } from "react";

export function formatMoney(amount: number, currency = "USD", opts?: Intl.NumberFormatOptions) {
  try {
    return new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: amount % 1 ? 2 : 0,
      ...opts,
    }).format(amount);
  } catch {
    return currency + " " + amount;
  }
}

export type MoneyProps = {
  amount: number;
  currency?: string;
  size?: "sm" | "md" | "lg" | "xl";
  basis?: string;
  unknown?: boolean;
  strike?: boolean;
  style?: CSSProperties;
};

/** Money always carries its currency and, where useful, its basis ("Proposed", "Ready to invoice"). */
export function Money({ amount, currency = "USD", size = "md", basis, unknown = false, strike = false, style }: MoneyProps) {
  const fs = { sm: 13, md: 14, lg: 18, xl: 30 }[size] || 14;
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", gap: 2, ...style }}>
      <span
        style={{
          font: (size === "xl" ? 600 : 500) + " " + fs + "px/1.15 var(--font-sans)",
          fontVariantNumeric: "tabular-nums",
          color: unknown ? "var(--text-tertiary)" : "var(--text-primary)",
          textDecoration: strike ? "line-through" : undefined,
          letterSpacing: size === "xl" ? "-0.01em" : undefined,
        }}
      >
        {unknown ? "Not set" : formatMoney(amount, currency)}
      </span>
      {basis && (
        <span
          style={{
            font: "var(--type-reference)",
            color: "var(--text-tertiary)",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
          }}
        >
          {basis}
        </span>
      )}
    </span>
  );
}
