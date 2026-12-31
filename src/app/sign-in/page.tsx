import type { Metadata } from "next";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Sign in — Hali" };

export default function SignInPage() {
  return <SignInForm />;
}
