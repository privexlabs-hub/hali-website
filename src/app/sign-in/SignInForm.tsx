"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Alert, Button, Checkbox, Link, TextInput } from "@/components/hali";
import { AuthShell, authTitle } from "@/components/site/AuthShell";
import { rememberEmail, signInWithPassword } from "@/lib/auth";

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    if (!email || !pw) {
      setErr("Enter your email and password.");
      return;
    }
    setBusy(true);
    setErr(null);
    const res = await signInWithPassword({ email, password: pw });
    setBusy(false);
    if (!res.ok) setErr(res.error);
  };

  const emailLink = () => {
    rememberEmail(email);
    router.push("/check-email");
  };

  return (
    <AuthShell
      footer={
        <span>
          New to Hali? <Link href="/sign-up">Create an agency account</Link>
        </span>
      }
    >
      <h1 style={authTitle}>Sign in</h1>
      {err && <Alert tone="error">{err}</Alert>}
      <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <TextInput label="Work email" type="email" inputMode="email" autoComplete="email" value={email} onChange={setEmail} />
        <TextInput label="Password" type="password" autoComplete="current-password" value={pw} onChange={setPw} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <Checkbox label="Keep me signed in on this device" />
          <Link href="/reset-password">Forgot password?</Link>
        </div>
        <Button type="submit" variant="primary" size="lg" fullWidth loading={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </form>
      <div style={{ display: "flex", alignItems: "center", gap: 10, font: "var(--type-supporting)", color: "var(--text-tertiary)" }}>
        <span style={{ flex: 1, borderTop: "1px solid var(--border-subtle)" }} />
        or
        <span style={{ flex: 1, borderTop: "1px solid var(--border-subtle)" }} />
      </div>
      <Button size="lg" fullWidth iconStart="mail" onClick={emailLink}>
        Email me a sign-in link
      </Button>
      <p style={{ margin: 0, font: "var(--type-supporting)", color: "var(--text-tertiary)" }}>
        Clients don&apos;t need an account — they use the secure link in their email.
      </p>
    </AuthShell>
  );
}
