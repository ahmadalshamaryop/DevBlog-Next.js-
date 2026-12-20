"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { UserI } from "@/core/interfaces/user.interface";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

async function request(path: string, method = "GET") {
  const token = (await cookies()).get("access_token")?.value;

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    return { error: "Unable to reach the users service." };
  }

  if (response.status === 401) redirect("/login?next=%2Fusers");
  if (response.status === 403) redirect("/posts");

  const data = await response.json().catch(() => null);
  if (!response.ok) return { error: data?.detail || "Something went wrong." };

  return { data };
}

export async function getUsers(): Promise<{ users?: UserI[]; error?: string }> {
  const { data, error } = await request("/users/");
  return { users: data, error };
}

export async function approveUser(id: number) {
  return { error: (await request(`/users/${id}/approve/`, "POST")).error };
}

export async function rejectUser(id: number) {
  return { error: (await request(`/users/${id}/reject/`, "POST")).error };
}

export async function deleteUser(id: number) {
  return { error: (await request(`/users/${id}/`, "DELETE")).error };
}
