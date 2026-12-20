"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Button from "@/components/ui/button/button";
import TextInput from "@/components/ui/textInput/textInput";
import "./authForm.css";

type AuthMode = "login" | "signup";

interface AuthFormProps {
  mode: AuthMode;
  nextPath?: string;
  registered?: boolean;
}

interface AuthResponse {
  authenticated?: boolean;
  error?: string;
}

function safeNextPath(path?: string) {
  if (!path?.startsWith("/")) return "/posts";

  try {
    const target = new URL(path, "https://devblog.local");
    return target.origin === "https://devblog.local"
      ? `${target.pathname}${target.search}${target.hash}`
      : "/posts";
  } catch {
    return "/posts";
  }
}

export default function AuthForm({
  mode,
  nextPath,
  registered = false,
}: AuthFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isSignup = mode === "signup";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response
        .json()
        .catch(() => null)) as AuthResponse | null;

      if (!response.ok) {
        setError(result?.error ?? "We couldn't complete your request.");
        return;
      }

      if (result?.authenticated) {
        router.replace(safeNextPath(nextPath));
        router.refresh();
      } else if (isSignup) {
        router.replace("/login?registered=1");
      } else {
        setError("Sign in succeeded, but no session was created.");
      }
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to reach the authentication service.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <Link href="/" className="auth-brand" aria-label="Devblog home">
          dev<span>blog</span>
        </Link>
        <h1>{isSignup ? "Create your account" : "Welcome back"}</h1>
        <p className="auth-description">
          {isSignup
            ? "Join the devblog community and share what you learn."
            : "Sign in to continue to devblog."}
        </p>

        {registered && (
          <p className="auth-notice" role="status">
            Account created. Sign in to continue.
          </p>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignup && (
            <TextInput
              label="Name"
              name="name"
              type="text"
              placeholder="Your name"
              autoComplete="name"
              required
            />
          )}
          <TextInput
            label="Username"
            name="username"
            type="text"
            placeholder="Your username"
            autoComplete="username"
            required
          />
          <TextInput
            label="Password"
            name="password"
            type="password"
            placeholder="Your password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            required
          />

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" size="large" loading={loading}>
            {isSignup ? "Create account" : "Sign in"}
          </Button>
        </form>

        <p className="auth-switch">
          {isSignup ? "Already have an account?" : "New to devblog?"}{" "}
          <Link href={isSignup ? "/login" : "/signup"}>
            {isSignup ? "Sign in" : "Create an account"}
          </Link>
        </p>
      </div>
    </section>
  );
}
