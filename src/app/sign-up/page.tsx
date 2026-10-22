import type { Metadata } from "next";
import { SignUpForm } from "./SignUpForm";

export const metadata: Metadata = { title: "Create your agency account — Hali" };

export default function SignUpPage() {
  return <SignUpForm />;
}
