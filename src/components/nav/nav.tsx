"use client";

import Link from "next/link";
import "./nav.css";

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/posts" className="nav-logo">
          dev<span>blog</span>
        </Link>
        <ul className="nav-links">
          <Link href="/posts" className={"nav-link"}>
            Posts
          </Link>
          <Link href="/about" className={"nav-link"}>
            About
          </Link>
        </ul>
      </div>
    </header>
  );
}
