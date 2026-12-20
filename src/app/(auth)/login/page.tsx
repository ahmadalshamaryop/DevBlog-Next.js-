import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/auth/loginForm";

export const metadata: Metadata = {
  title: "Sign in - devblog",
  description: "Sign in to your devblog account.",
};

type Props = {
  searchParams: Promise<{ next?: string; registered?: string }>;
};

async function LoginContent({ searchParams }: Props) {
  const { next, registered } = await searchParams;
  return <LoginForm nextPath={next} registered={registered === "1"} />;
}

export default function LoginPage(props: Props) {
  return (
    <Suspense fallback={null}>
      <LoginContent {...props} />
    </Suspense>
  );
}
