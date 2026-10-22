"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button, Link, TextInput } from "@/components/hali";
import { AuthShell, authTitle } from "@/components/site/AuthShell";
import { rememberEmail } from "@/lib/auth";

type Errors = { name?: string; agency?: string; email?: string; pw?: string };

export function SignUpForm() {
  const router = useRouter();
  const [d, setD] = useState({ name: "", agency: "", email: "", pw: "" });
  const [e, setE] = useState<Errors>({});
  const set = (k: keyof typeof d) => (v: string) => setD({ ...d, [k]: v });

  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const x: Errors = {};
    if (!d.name.trim()) x.name = "Add your name.";
    if (!d.agency.trim()) x.agency = "Add your agency name — you can change it later.";
    if (!/^\S+@\S+\.\S+$/.test(d.email)) x.email = "Enter a full email address.";
    if (d.pw.length < 10) x.pw = "Use at least 10 characters.";
    setE(x);
    if (Object.keys(x).length) return;
    rememberEmail(d.email);
    router.push("/check-email");
  };

  return (
    <AuthShell
      footer={
        <span>
          Already have an account? <Link href="/sign-in">Sign in</Link>
        </span>
      }
    >
      <div>
        <h1 style={authTitle}>Create your agency account</h1>
        <p style={{ margin: "6px 0 0", font: "var(--type-body)", color: "var(--text-secondary)" }}>
          Next, you&apos;ll set up the page clients use to enquire. About 5 minutes.
        </p>
      </div>
      <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <TextInput label="Your name" autoComplete="name" value={d.name} onChange={set("name")} error={e.name} />
        <TextInput label="Agency name" autoComplete="organization" value={d.agency} onChange={set("agency")} error={e.agency} />
        <TextInput
          label="Work email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={d.email}
          onChange={set("email")}
          error={e.email}
        />
        <TextInput
          label="Password"
          type="password"
          autoComplete="new-password"
          value={d.pw}
          onChange={set("pw")}
          error={e.pw}
          help={!e.pw ? "At least 10 characters." : undefined}
        />
        <Button type="submit" variant="primary" size="lg" fullWidth>
          Create account
        </Button>
        <p style={{ margin: 0, font: "var(--type-supporting)", color: "var(--text-tertiary)" }}>
          By creating an account you agree to the <Link href="/legal/terms">Terms</Link> and{" "}
          <Link href="/legal/privacy">Privacy notice</Link>.
        </p>
      </form>
    </AuthShell>
  );
}
