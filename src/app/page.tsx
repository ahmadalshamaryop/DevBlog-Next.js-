import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "devblog",
  description: "home page of devblog.",
};

export default function HomePage() {
  <>
    <div>
      <h1>Welcome to the Blog</h1>
      <p>This is a simple blog built with Next.js</p>
    </div>
  </>;
}
