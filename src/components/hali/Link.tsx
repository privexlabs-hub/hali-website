"use client";

import NextLink from "next/link";
import { useState, type CSSProperties, type MouseEventHandler, type ReactNode } from "react";
import { Icon } from "./Icon";

export type LinkProps = {
  href?: string;
  children?: ReactNode;
  variant?: "inline" | "standalone" | "subtle";
  external?: boolean;
  icon?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  style?: CSSProperties;
};

/** Text link. Internal paths use next/link for client-side navigation. */
export function Link({ href = "#", children, variant = "inline", external = false, icon, onClick, style }: LinkProps) {
  const [h, setH] = useState(false);
  const sa = variant === "standalone";
  const props = {
    onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      color: variant === "subtle" ? "var(--text-secondary)" : h ? "var(--text-link-hover)" : "var(--text-link)",
      textDecoration: sa && !h ? "none" : "underline",
      textDecorationThickness: "1px",
      textUnderlineOffset: "3px",
      font: sa ? "500 14px/1.3 var(--font-sans)" : "inherit",
      display: sa ? "inline-flex" : "inline",
      alignItems: "center",
      gap: 4,
      minHeight: sa ? 32 : undefined,
      ...style,
    } satisfies CSSProperties,
  };
  const body = (
    <>
      {icon && <Icon name={icon} size={15} />}
      {children}
      {external && (
        <>
          <Icon name="arrow-up-right" size={13} style={{ marginLeft: 2, verticalAlign: "-1px" }} />
          <span className="h-visually-hidden"> (opens in a new tab)</span>
        </>
      )}
    </>
  );
  if (external || !href.startsWith("/")) {
    return (
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} {...props}>
        {body}
      </a>
    );
  }
  return (
    <NextLink href={href} {...props}>
      {body}
    </NextLink>
  );
}
