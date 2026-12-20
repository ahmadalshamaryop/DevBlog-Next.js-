import type { Metadata } from "next";
import AuthForm from "@/components/auth/authForm";

export const metadata: Metadata = {
  title: "Create an account - devblog",
  description: "Create a devblog account.",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
