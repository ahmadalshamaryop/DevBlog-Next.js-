import { forwardAuthRequest } from "../auth-handler";

export async function POST(request: Request) {
  return forwardAuthRequest(
    request,
    "/auth/siginup",
    ["name", "username", "password"],
    false,
  );
}
