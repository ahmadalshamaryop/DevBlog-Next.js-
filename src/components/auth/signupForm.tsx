"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Button from "@/components/ui/button/button";
import TextInput from "@/components/ui/textInput/textInput";
import "./authForm.css";
import { signup } from "@/app/(auth)/auth-apis.service";

export default function SignupForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    try {
      await signup({
        name: String(form.get("name")),
        username: String(form.get("username")),
        password: String(form.get("password")),
      });
      router.replace("/login?registered=1");
      setLoading(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create your account.",
      );
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <Link href="/" className="auth-brand" aria-label="Devblog home">
          dev<span>blog</span>
        </Link>
        <h1>Create your account</h1>
        <p className="auth-description">
          Join the devblog community and share what you learn.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <TextInput
            label="Name"
            name="name"
            type="text"
            placeholder="Your name"
            autoComplete="name"
            required
          />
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
            autoComplete="new-password"
            required
          />

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" size="large" loading={loading}>
            Create account
          </Button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link href="/login">Sign in</Link>
        </p>
      </div>
    </section>
  );
}
