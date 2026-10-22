"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { LEGAL_LINKS } from "@/components/site/legal-links";

export function LegalNav() {
  const path = usePathname();
  return (
    <nav aria-label="Legal">
      {LEGAL_LINKS.map((l) => (
        <NextLink key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>
          {l.label}
        </NextLink>
      ))}
    </nav>
  );
}
