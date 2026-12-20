"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Button from "@/components/ui/button/button";
import TextInput from "@/components/ui/textInput/textInput";
import "./authForm.css";
import { login } from "@/app/(auth)/auth-apis.service";

interface Props {
  nextPath?: string;
  registered?: boolean;
}

export default function LoginForm({
  nextPath = "",
  registered = false,
}: Props) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    try {
      const result = await login(
        String(form.get("username")),
        String(form.get("password")),
      );
      if (result.error) {
        setError(result.error);
        return;
      }

      router.refresh();
      router.push("/posts");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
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
        <h1>Welcome back</h1>
        <p className="auth-description">Sign in to continue to devblog.</p>

        {registered && (
          <p className="auth-notice" role="status">
            Account created. Sign in to continue.
          </p>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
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
            autoComplete="current-password"
            required
          />

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" size="large" loading={loading}>
            Sign in
          </Button>
        </form>

        <p className="auth-switch">
          New to devblog? <Link href="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  );
}
