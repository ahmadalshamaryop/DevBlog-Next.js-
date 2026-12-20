import type { Metadata } from "next";
import SignupForm from "@/components/auth/signupForm";

export const metadata: Metadata = {
  title: "Create an account - devblog",
  description: "Create a devblog account.",
};

export default function SignupPage() {
  return <SignupForm />;
}
