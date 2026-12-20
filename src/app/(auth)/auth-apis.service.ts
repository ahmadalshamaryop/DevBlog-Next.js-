"use server";

import { cookies } from "next/headers";

const BASE_URL = process.env.API_URL ?? process.env.NEXT_PUBLIC_BASE_URL;

type Result = { error?: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function post(path: string, body: object) {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    return {
      ok: false as const,
      error:
        typeof data?.detail === "string"
          ? data.detail
          : "Something went wrong.",
    };
  }
  return { ok: true as const, data };
}

export async function login(
  username: string,
  password: string,
): Promise<Result> {
  const res = await post("/auth/login", { username, password });
  if (!res.ok) return { error: res.error };

  const accessToken = isRecord(res.data) ? res.data.access_token : undefined;
  if (typeof accessToken !== "string" || accessToken.trim() === "") {
    return { error: "The authentication service did not return an access token." };
  }

  const cookieStore = await cookies();
  cookieStore.set("access_token", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60,
  });

  return {};
}

export async function signup(user: {
  name: string;
  username: string;
  password: string;
}): Promise<Result> {
  const res = await post("/auth/signup", user);
  return res.ok ? {} : { error: res.error };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("access_token");
}
