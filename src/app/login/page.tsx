import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/auth/authForm";

export const metadata: Metadata = {
  title: "Sign in - devblog",
  description: "Sign in to your devblog account.",
};


type LoginPageProps = {
  searchParams: Promise<{
    next?: string | string[];
    registered?: string | string[];
  }>;
};

async function LoginContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const nextPath = Array.isArray(params.next) ? params.next[0] : params.next;
  const registered = Array.isArray(params.registered)
    ? params.registered[0]
    : params.registered;

  return (
    <AuthForm
      mode="login"
      nextPath={nextPath}
      registered={registered === "1"}
    />
  );
}

export default function LoginPage(props: LoginPageProps) {
  return (
    <Suspense fallback={null}>
      <LoginContent {...props} />
    </Suspense>
  );
}
