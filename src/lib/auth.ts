"use client";

// Auth isn't wired to a backend yet. These stand-ins mirror the design's prototype behaviour
// (ui_kits/patterns/Auth.jsx) so the flows can be reviewed; replace them with real API calls.

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const EMAIL_KEY = "hali_auth_email";

export async function signInWithPassword(credentials: { email: string; password: string }): Promise<{ ok: false; error: string }> {
  void credentials; // unused until there is a backend to send them to
  await wait(800);
  return { ok: false, error: "That email and password don't match. Check them or sign in with an email link." };
}

/** Remembers the address for the "Check your email" screen without putting it in the URL. */
export function rememberEmail(email: string) {
  try {
    sessionStorage.setItem(EMAIL_KEY, email);
  } catch {}
}

export function recalledEmail(): string {
  try {
    return sessionStorage.getItem(EMAIL_KEY) || "";
  } catch {
    return "";
  }
}
