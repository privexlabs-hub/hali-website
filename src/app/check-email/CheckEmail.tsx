"use client";

import { useState, useSyncExternalStore } from "react";
import { Alert, Button, Icon, Link } from "@/components/hali";
import { AuthShell, authTitle } from "@/components/site/AuthShell";
import { recalledEmail } from "@/lib/auth";

const noop = () => () => {};

export function CheckEmail() {
  const email = useSyncExternalStore(noop, recalledEmail, () => "");
  const [sent, setSent] = useState(false);
  return (
    <AuthShell footer={<Link href="/sign-in">Back to sign in</Link>}>
      <Icon name="mail-check" size={28} color="var(--icon-secondary)" />
      <h1 style={authTitle}>Check your email</h1>
      <p style={{ margin: 0, font: "var(--type-body-client)" }}>
        Hali sent a link to {email ? <b>{email}</b> : "your email address"}. It works once and expires in 15 minutes.
      </p>
      {sent && <Alert tone="success">Sent again. Check spam if it doesn&apos;t arrive in a minute.</Alert>}
      <Button onClick={() => setSent(true)} disabled={sent}>
        {sent ? "Link sent" : "Resend link"}
      </Button>
    </AuthShell>
  );
}
