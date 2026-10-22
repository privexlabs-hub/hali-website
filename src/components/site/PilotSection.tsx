"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import NextLink from "next/link";
import { Alert, Button, Select, TextInput } from "@/components/hali";
import { submitPilotApplication, TEAM_SIZE_OPTIONS } from "@/lib/pilot-form";
import { CheckList, Lede } from "./ui";

type Errors = { name?: string; agency?: string; email?: string };

export function PilotSection({ ctaLabel }: { ctaLabel: string }) {
  const [name, setName] = useState("");
  const [agency, setAgency] = useState("");
  const [email, setEmail] = useState("");
  const [size, setSize] = useState("");
  const [today, setToday] = useState("");
  const [sendError, setSendError] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const firstName = name.trim().split(" ")[0] || "there";

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (busy) return;
    const x: Errors = {};
    if (!name.trim()) x.name = "Add your name.";
    if (!agency.trim()) x.agency = "Add your agency's name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) x.email = "Enter a full email address so the team can reply.";
    setErrors(x);
    if (Object.keys(x).length) return;
    setBusy(true);
    setSendError(false);
    try {
      await submitPilotApplication({ name, agency, email, size, today });
      setSubmitted(true);
    } catch {
      setSendError(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="pilot" style={{ background: "var(--action-commit-bg)", color: "#FFFFFF", scrollMarginTop: 64 }}>
      <div
        className="h-split"
        style={
          {
            maxWidth: 1200,
            margin: "0 auto",
            padding: "clamp(56px,8vw,104px) var(--gutter)",
            "--split-gap": "40px",
            boxSizing: "border-box",
          } as CSSProperties
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h2
            style={{
              margin: 0,
              font: "600 clamp(28px,4vw,40px)/1.12 var(--font-display)",
              letterSpacing: "-0.025em",
              color: "#FFFFFF",
            }}
          >
            {ctaLabel}
          </h2>
          <Lede color="#D3E6E3">
            Hali is onboarding a small group of independent studios. You get hands-on setup, a direct line to the team, and
            founding terms.
          </Lede>
          <CheckList
            color="#D3E6E3"
            iconColor="#FFFFFF"
            items={[
              "Set up your page and first engagement together",
              "Bring an existing project — the team imports the agreement",
              "Shape what gets built next",
            ]}
          />
        </div>
        <div
          style={{
            background: "var(--surface-card)",
            color: "var(--text-primary)",
            borderRadius: 16,
            padding: "clamp(20px,3vw,28px)",
          }}
        >
          {submitted ? (
            <div role="status" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <i className="icon-circle-check" aria-hidden="true" style={{ fontSize: 26, color: "var(--success-icon)" }} />
              <div style={{ font: "600 22px/1.2 var(--font-display)" }}>Thanks, {firstName}.</div>
              <p style={{ margin: 0, font: "var(--type-body-client)" }}>
                The Hali team will email {email} within two working days to arrange a short call.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="h-auto-grid" style={{ "--auto-min": "200px", "--auto-gap": "14px" } as CSSProperties}>
                <TextInput label="Your name" autoComplete="name" value={name} onChange={setName} error={errors.name} />
                <TextInput
                  label="Agency"
                  autoComplete="organization"
                  value={agency}
                  onChange={setAgency}
                  error={errors.agency}
                />
              </div>
              <TextInput
                label="Work email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={setEmail}
                error={errors.email}
              />
              <Select
                label="Team size"
                optional
                placeholder="Choose"
                value={size}
                onChange={setSize}
                options={TEAM_SIZE_OPTIONS}
              />
              <TextInput
                label="How do you track scope and extra work today?"
                optional
                multiline
                rows={3}
                value={today}
                onChange={setToday}
              />
              {sendError && (
                <Alert tone="error" title="Your request wasn't sent">
                  Check your connection and try again. Nothing you entered has been lost.
                </Alert>
              )}
              <Button type="submit" variant="primary" size="lg" fullWidth loading={busy}>
                {busy ? "Sending…" : "Request a pilot place"}
              </Button>
              <p style={{ margin: 0, font: "var(--type-supporting)", color: "var(--text-tertiary)" }}>
                These details are used only to contact you about the pilot, and deleted after 12 months if you don&apos;t
                join. See the <NextLink href="/legal/privacy">Privacy Policy</NextLink>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
