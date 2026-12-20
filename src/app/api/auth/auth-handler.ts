import { NextResponse } from "next/server";

type JsonRecord = Record<string, unknown>;

function isJsonRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getErrorMessage(value: unknown): string | undefined {
  if (!isJsonRecord(value)) return undefined;

  for (const key of ["detail", "message", "error"]) {
    if (typeof value[key] === "string") return value[key];
  }

  return undefined;
}

export async function forwardAuthRequest(
  request: Request,
  endpoint: string,
  requiredFields: string[],
  requireToken: boolean,
) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  if (!isJsonRecord(payload)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  for (const field of requiredFields) {
    if (typeof payload[field] !== "string" || payload[field].trim() === "") {
      return NextResponse.json(
        { error: `${field} is required.` },
        { status: 400 },
      );
    }
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) {
    return NextResponse.json(
      { error: "Authentication API is not configured." },
      { status: 500 },
    );
  }

  let upstreamResponse: Response;
  try {
    upstreamResponse = await fetch(
      `${baseUrl.replace(/\/+$/, "")}${endpoint}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to reach the authentication service." },
      { status: 502 },
    );
  }

  let upstreamBody: unknown;
  try {
    upstreamBody = await upstreamResponse.json();
  } catch {
    upstreamBody = null;
  }

  if (!upstreamResponse.ok) {
    return NextResponse.json(
      {
        error:
          getErrorMessage(upstreamBody) ??
          "Authentication request was rejected.",
      },
      { status: upstreamResponse.status },
    );
  }

  const accessToken =
    isJsonRecord(upstreamBody) &&
    typeof upstreamBody.access_token === "string" &&
    upstreamBody.access_token.length > 0
      ? upstreamBody.access_token
      : undefined;

  if (requireToken && !accessToken) {
    return NextResponse.json(
      { error: "The authentication service did not return an access token." },
      { status: 502 },
    );
  }

  const response = NextResponse.json({
    authenticated: Boolean(accessToken),
  });

  if (accessToken) {
    response.cookies.set("access_token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
  }

  return response;
}
