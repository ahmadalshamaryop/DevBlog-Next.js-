"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { UserI } from "@/core/interfaces/user.interface";
import { Role } from "@/core/enums/user.enm";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

type RequestResult = {
  data?: unknown;
  error?: string;
  status?: number;
};

async function request(path: string, method = "GET") {
  const token = (await cookies()).get("access_token")?.value;

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    return {
      error: "Unable to reach the users service.",
    } satisfies RequestResult;
  }

  if (response.status === 401) redirect("/login?next=%2Fusers");

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    return {
      error:
        isRecord(data) && typeof data.detail === "string"
          ? data.detail
          : "Something went wrong.",
      status: response.status,
    } satisfies RequestResult;
  }

  return { data } satisfies RequestResult;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function getUsers(role?: number): Promise<{
  users?: UserI[];
  error?: string;
  status?: number;
}> {
  let url = "";

  if (role) {
    url = `/users?role=${2}`;
  } else {
    url = `/users/`;
  }

  const { data, error, status } = await request(url);

  return {
    users: Array.isArray(data) ? (data as UserI[]) : undefined,
    error,
    status,
  };
}

export async function getCurrentUserRole(): Promise<Role | undefined> {
  const { data, error } = await request("/users/me");
  if (error || !isRecord(data)) return undefined;
  if (data.role === Role.ADMIN || data.role === Role.USER) return data.role;
  return undefined;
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
