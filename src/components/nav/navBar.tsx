"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import RadioButton from "../ui/radioButton/radioButton";
import "./nav.css";
import { logout } from "@/app/(auth)/auth-apis.service";

export default function NavBar({
  loggedIn,
  isAdmin,
}: {
  loggedIn: boolean;
  isAdmin: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const linkClass = (href: string) =>
    `nav-link ${pathname.startsWith(href) ? "active" : ""}`;

  function handleLogout() {
    logout();
    router.replace("/login");
    router.refresh();
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="nav-logo">
          dev<span>blog</span>
        </Link>

        <RadioButton />

        <ul className="nav-links">
          {loggedIn ? (
            <>
              <li>
                <Link href="/posts" className={linkClass("/posts")}>
                  Posts
                </Link>
              </li>
              {isAdmin && (
                <li>
                  <Link href="/users" className={linkClass("/users")}>
                    Users
                  </Link>
                </li>
              )}
              <li>
                <Link href="/about" className={linkClass("/about")}>
                  About
                </Link>
              </li>
              <li>
                <button className="nav-link" onClick={handleLogout}>
                  Log out
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link href="/login" className={linkClass("/login")}>
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/signup" className={linkClass("/signup")}>
                  Sign up
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </header>
  );
}
