"use client";

import { useState } from "react";
import { Button } from "@/components/hali";

export function CopyPromptButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="secondary"
      iconStart={copied ? "check" : "copy"}
      ariaLabel="Copy prompt"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          // ignore
        }
      }}
    >
      {copied ? "Copied" : "Copy prompt"}
    </Button>
  );
}
