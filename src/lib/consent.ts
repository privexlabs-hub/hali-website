"use client";

import { useSyncExternalStore } from "react";

/** Cookie consent record ("hali_consent", 12 months). */
export type Consent = {
  necessary: true;
  analytics: boolean;
  advertising: boolean;
  at: string;
  version: 2;
};

const KEY = "hali_consent";
const CHANGE_EVENT = "hali-consent-change";
const SETTINGS_EVENT = "hali-cookie-settings";
/** Server/hydration snapshot: consent is unknown until the client reads storage. */
export const CONSENT_UNKNOWN = "__unknown__";

function read(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CHANGE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
}

export function parseConsent(raw: string | null): Consent | null {
  if (!raw || raw === CONSENT_UNKNOWN) return null;
  try {
    const v = JSON.parse(raw);
    if (v?.version === 2 && typeof v?.analytics === "boolean" && typeof v?.advertising === "boolean") {
      return v as Consent;
    }
    // migrate v1 (analytics-only) to v2; advertising defaults to off until re-confirmed
    if (v?.version === 1 && typeof v?.analytics === "boolean") {
      return { necessary: true, analytics: v.analytics, advertising: false, at: v.at || new Date().toISOString(), version: 2 };
    }
    return null;
  } catch {
    return null;
  }
}

/** Raw stored consent: `CONSENT_UNKNOWN` before hydration, `null` when the visitor hasn't chosen yet. */
export function useStoredConsent(): string | null {
  return useSyncExternalStore(subscribe, read, () => CONSENT_UNKNOWN);
}

export function saveConsent(choices: { analytics: boolean; advertising: boolean }) {
  const v: Consent = { necessary: true, ...choices, at: new Date().toISOString(), version: 2 };
  try {
    localStorage.setItem(KEY, JSON.stringify(v));
  } catch {}
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** True only after an explicit opt-in. Gate any analytics script on this. */
export function hasAnalyticsConsent() {
  return parseConsent(read())?.analytics === true;
}

/** True only after an explicit opt-in. Gate any advertising script on this. */
export function hasAdvertisingConsent() {
  return parseConsent(read())?.advertising === true;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(SETTINGS_EVENT));
}

export function onOpenCookieSettings(cb: () => void) {
  window.addEventListener(SETTINGS_EVENT, cb);
  return () => window.removeEventListener(SETTINGS_EVENT, cb);
}
