import type { Metadata } from "next";
import Link from "next/link";
import "./home.css";

export const metadata: Metadata = {
  title: "devblog",
  description: "home page of devblog.",
};

export default function HomePage() {
  return (
    <section className="home-page">
      <div className="home-content">
        <p className="home-eyebrow">Ideas worth sharing</p>
        <h1>Welcome to devblog</h1>
        <p className="home-description">
          A place for our team to share what we learn about CSS, React,
          TypeScript, testing, and performance.
        </p>
        <div className="home-actions">
          <Link href="/posts" className="home-primary-link">
            Explore posts
          </Link>
          <Link href="/signup" className="home-secondary-link">
            Join the community
          </Link>
        </div>
      </div>
    </section>
  );
}
