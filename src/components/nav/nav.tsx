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
          <li>
            <Link
              href="/posts"
              className={
                pathname.startsWith("/posts") ? "nav-link active" : "nav-link"
              }
            >
              Posts
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className={
                pathname.startsWith("/about") ? "nav-link active" : "nav-link"
              }
            >
              About
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
