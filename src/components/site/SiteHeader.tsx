"use client";

import NextLink from "next/link";
import { useState } from "react";
import { Button, Logo } from "@/components/hali";
import { scrollToId } from "@/lib/site-config";
import { useTheme } from "./useTheme";

const NAV = [
  { href: "#how", label: "How it works" },
  { href: "#clients", label: "For clients" },
  { href: "#trust", label: "Trust" },
  { href: "#tools", label: "Tools" },
  { href: "#faq", label: "FAQ" },
];

const mobileLink = {
  minHeight: 44,
  display: "flex",
  alignItems: "center",
  font: "500 16px var(--font-sans)",
  color: "var(--text-primary)",
  textDecoration: "none",
} as const;

export function SiteHeader({ ctaLabel }: { ctaLabel: string }) {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = theme === "dark";
  const themeLabel = isDark ? "Switch to light mode" : "Switch to dark mode";
  const closeMenu = () => setMenuOpen(false);
  const goPilot = () => {
    closeMenu();
    scrollToId("pilot");
  };

  return (
    <header
      style={{ position: "sticky", top: 0, zIndex: 20, background: "var(--surface-page)", borderBottom: "1px solid var(--border-subtle)" }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 var(--gutter)",
          height: 64,
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <a href="#top" aria-label="Hali home" style={{ display: "flex" }}>
          <Logo height={26} />
        </a>
        <nav aria-label="Main" className="h-hide-sm-down" style={{ display: "flex", gap: 22, marginLeft: 12 }}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="nav-link">
              {n.label}
            </a>
          ))}
        </nav>
        <span style={{ flex: 1 }} />
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
          className="theme-toggle"
          style={{
            width: 40,
            height: 40,
            flex: "none",
            display: "grid",
            placeItems: "center",
            border: 0,
            borderRadius: 6,
            color: "var(--icon-primary)",
            cursor: "pointer",
            fontSize: 18,
          }}
        >
          {/* Theme is unknown until hydration; render the icon only once it's known. */}
          {theme && <i className={isDark ? "icon-sun" : "icon-moon"} aria-hidden="true" />}
        </button>
        <NextLink
          href="/sign-in"
          className="h-hide-xs"
          style={{ font: "500 14px var(--font-sans)", color: "var(--text-primary)", textDecoration: "none" }}
        >
          Sign in
        </NextLink>
        <span className="h-hide-xs">
          <Button variant="primary" onClick={goPilot}>
            {ctaLabel}
          </Button>
        </span>
        <button
          type="button"
          className="h-show-xs"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            width: 44,
            height: 44,
            border: 0,
            background: "none",
            color: "var(--icon-primary)",
            fontSize: 20,
            cursor: "pointer",
          }}
        >
          <i className={menuOpen ? "icon-x" : "icon-menu"} aria-hidden="true" />
        </button>
      </div>
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          style={{
            borderTop: "1px solid var(--border-subtle)",
            padding: "8px var(--gutter) 16px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={closeMenu} style={mobileLink}>
              {n.label}
            </a>
          ))}
          <NextLink href="/sign-in" style={mobileLink}>
            Sign in
          </NextLink>
          <div style={{ paddingTop: 8 }}>
            <Button variant="primary" size="lg" fullWidth onClick={goPilot}>
              {ctaLabel}
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
