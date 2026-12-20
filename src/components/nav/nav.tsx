"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./nav.css";
import { Suspense } from "react";
import RadioButton from "../ui/radioButton/radioButton";

export function NavBar() {
  const pathname = usePathname();

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="nav-logo">
          dev<span>blog</span>
        </Link>

        <RadioButton />
        <ul className="nav-links">
          <Link
            href="/posts"
            className={`nav-link ${pathname.startsWith("/posts") ? "active" : ""}`}
          >
            Posts
          </Link>

          <Link
            href="/users"
            className={`nav-link ${pathname.startsWith("/users") ? "active" : ""}`}
          >
            Users
          </Link>

          <Link
            href="/about"
            className={`nav-link ${pathname === "/about" ? "active" : ""}`}
          >
            About
          </Link>
          <Link
            href="/login"
            className={`nav-link ${pathname === "/login" ? "active" : ""}`}
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className={`nav-link ${pathname === "/signup" ? "active" : ""}`}
          >
            Sign up
          </Link>
        </ul>
      </div>
    </header>
  );
}

export default function Nav() {
  return (
    <Suspense fallback={<>Loading...</>}>
      <NavBar />
    </Suspense>
  );
}
