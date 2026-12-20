import { Suspense } from "react";
import "./about.css";
import AboutToggle from "./aboutToggle/aboutToggle";
import Team from "@/components/ui/team/team";
import { Metadata } from "next";
import { getUsers } from "../users/users-apis.service";

export const metadata: Metadata = {
  title: "about - devblog",
  description: "about page of devblog.",
};

export async function AboutPageContent() {
  const { users, error, status } = await getUsers();
  if (error && status !== 403) throw new Error(error);

  return (
    <div className="about-card">
      <p className="about-intro">
        devblog is a small blog where our team shares what we learn about CSS,
        React, TypeScript, testing and performance.
      </p>
      {users && (
        <>
          <Team users={users} />
          <AboutToggle users={users} />
        </>
      )}
    </div>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={null}>
      <AboutPageContent />
    </Suspense>
  );
}
