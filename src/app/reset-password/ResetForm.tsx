"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button, Link, TextInput } from "@/components/hali";
import { AuthShell, authTitle } from "@/components/site/AuthShell";
import { rememberEmail } from "@/lib/auth";

export function ResetForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [err, setErr] = useState<string>();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErr("Enter a full email address.");
      return;
    }
    rememberEmail(email);
    router.push("/check-email");
  };

  return (
    <AuthShell footer={<Link href="/sign-in">Back to sign in</Link>}>
      <h1 style={authTitle}>Reset your password</h1>
      <p style={{ margin: 0, font: "var(--type-body)", color: "var(--text-secondary)" }}>
        Hali will email a reset link if an account exists for this address.
      </p>
      <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <TextInput
          label="Work email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          error={err}
        />
        <Button type="submit" variant="primary" size="lg" fullWidth>
          Send reset link
        </Button>
      </form>
    </AuthShell>
  );
}
