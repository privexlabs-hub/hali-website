import NextLink from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/hali";

/** Centered card used by sign in, sign up, reset and check-your-email (design system ui_kits/patterns/Auth). */
export function AuthShell({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  return (
    <main
      id="main"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "clamp(24px,8vw,72px) var(--gutter) 32px",
        background: "var(--surface-page)",
        color: "var(--text-primary)",
      }}
    >
      <NextLink href="/" aria-label="Hali home" style={{ marginBottom: 28 }}>
        <Logo height={28} />
      </NextLink>
      <div
        style={{
          width: "100%",
          maxWidth: 400,
          background: "var(--surface-card)",
          border: "1px solid var(--border-default)",
          borderRadius: 14,
          padding: "clamp(20px,5vw,28px)",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {children}
      </div>
      {footer && <div style={{ marginTop: 16, font: "var(--type-supporting)", color: "var(--text-secondary)" }}>{footer}</div>}
    </main>
  );
}

export const authTitle = { margin: 0, font: "var(--type-headline-sm)", letterSpacing: "var(--tracking-heading)" } as const;
