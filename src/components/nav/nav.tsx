import { Suspense } from "react";
import { cookies } from "next/headers";
import NavBar from "./navBar";
import { getCurrentUserRole } from "@/app/users/users-apis.service";
import { Role } from "@/core/enums/user.enm";

async function NavContent() {
  const loggedIn = Boolean((await cookies()).get("access_token")?.value);
  const isAdmin = loggedIn && (await getCurrentUserRole()) === Role.ADMIN;
  return <NavBar loggedIn={loggedIn} isAdmin={isAdmin} />;
}

export default function Nav() {
  return (
    <Suspense fallback={null}>
      <NavContent />
    </Suspense>
  );
}
