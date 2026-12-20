const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

async function post(path: string, body: object) {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      typeof data?.detail === "string" ? data.detail : "Something went wrong.",
    );
  }
  return data;
}

export async function login(username: string, password: string) {
  const data = await post("/auth/login", { username, password });
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `access_token=${data.access_token}; path=/; samesite=lax${secure}`;
}

export function signup(user: {
  name: string;
  username: string;
  password: string;
}) {
  return post("/auth/signup", user);
}

export function logout() {
  document.cookie = "access_token=; path=/; max-age=0";
}
