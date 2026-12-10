import { getAuthors } from "@/core/apis/api";
import "./about.css";
import AboutToggle from "./aboutToggle/aboutToggle";
import Team from "@/components/ui/team/team";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "about - devblog",
  description: "about page of devblog.",
};

export default async function AboutPage() {
  const authors = await getAuthors();

  return (
    <div className="about-card">
      <p className="about-intro">
        devblog is a small blog where our team shares what we learn about CSS,
        React, TypeScript, testing and performance.
      </p>
      <Team authors={authors} />
      <AboutToggle />
    </div>
  );
}
