import type { Metadata } from "next";
import { ResetForm } from "./ResetForm";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Reset your password — Hali" };

export default function ResetPasswordPage() {
  return <ResetForm />;
}
