"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./nav.css";

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/posts" className="nav-logo">
          dev<span>blog</span>
        </Link>

        <ul className="nav-links">
          <Link
            href="/posts"
            className={`nav-link ${pathname.startsWith("/posts") ? "active" : ""}`}
          >
            Posts
          </Link>

          <Link
            href="/about"
            className={`nav-link ${pathname === "/about" ? "active" : ""}`}
          >
            About
          </Link>
        </ul>
      </div>
    </header>
  );
}
