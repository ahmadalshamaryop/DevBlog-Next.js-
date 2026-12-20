import { Suspense } from "react";
import { cookies } from "next/headers";
import NavBar from "./navBar";

async function NavContent() {
  const loggedIn = Boolean((await cookies()).get("access_token")?.value);
  return <NavBar loggedIn={loggedIn} />;
}

export default function Nav() {
  return (
    <Suspense fallback={null}>
      <NavContent />
    </Suspense>
  );
}
