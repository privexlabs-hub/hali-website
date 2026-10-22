// Pilot sign-ups are stored in the "Join the pilot" Google Form. The site posts to the form's
// response endpoint directly, so the page keeps the design system's form instead of an iframe.
// If the Google Form's questions change, update the entry IDs and team-size options here
// (they're in the form's page source as FB_PUBLIC_LOAD_DATA_).

const FORM_ID = "1FAIpQLSe5rbycFV2e6RE66vAOJEUwAQv8b-d1rscYU3yDOOHi0fHQTw";
const ACTION = `https://docs.google.com/forms/d/e/${FORM_ID}/formResponse`;

const ENTRY = {
  name: "entry.471935439",
  agency: "entry.228332172",
  email: "entry.1845173666",
  size: "entry.1358932476",
  today: "entry.251441801",
};

/** Must match the Google Form's dropdown choices exactly, or Google rejects the response. */
export const TEAM_SIZE_OPTIONS = ["Just me", "2-5", "6-10", "11-21", "21+ people"];

export type PilotApplication = { name: string; agency: string; email: string; size: string; today: string };

/**
 * Google doesn't allow cross-origin reads, so the response is opaque: this resolves once the request
 * has been sent, and rejects only on a network failure.
 */
export async function submitPilotApplication(a: PilotApplication) {
  const body = new URLSearchParams();
  for (const k of Object.keys(ENTRY) as (keyof PilotApplication)[]) {
    const v = a[k].trim();
    if (v) body.set(ENTRY[k], v);
  }
  await fetch(ACTION, { method: "POST", mode: "no-cors", body });
}
