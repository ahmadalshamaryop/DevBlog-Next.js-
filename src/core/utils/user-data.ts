import type { UserI } from "@/core/interfaces/user.interface";
import { Role, UserStatus } from "../enums/user.enm";

function isUser(value: unknown): value is UserI {
  if (typeof value !== "object" || value === null) return false;

  const user = value as Record<string, unknown>;
  return (
    typeof user.id === "number" &&
    Number.isInteger(user.id) &&
    user.id > 0 &&
    typeof user.name === "string" &&
    typeof user.username === "string" &&
    (user.role === Role.USER || user.role === Role.ADMIN) &&
    (user.status === UserStatus.PENDING ||
      user.status === UserStatus.APPROVED ||
      user.status === UserStatus.REJECTED)
  );
}

export function parseUsers(payload: unknown): UserI[] | undefined {
  const users = Array.isArray(payload)
    ? payload
    : typeof payload === "object" &&
        payload !== null &&
        "users" in payload &&
        Array.isArray(payload.users)
      ? payload.users
      : undefined;

  return users?.every(isUser) ? users : undefined;
}

export function getUsersErrorMessage(payload: unknown, fallback: string) {
  if (typeof payload !== "object" || payload === null) return fallback;
  const error = "error" in payload ? payload.error : undefined;
  const detail = "detail" in payload ? payload.detail : undefined;
  return typeof error === "string"
    ? error
    : typeof detail === "string"
      ? detail
      : fallback;
}
