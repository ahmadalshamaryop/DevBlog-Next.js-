"use client";

import { useState } from "react";
import "./about-toggle.css";
import AboutDetails from "../aboutDetails/aboutDetails";
import { UserI } from "@/core/interfaces/user.interface";

export default function AboutToggle({ users }: { users: UserI[] | undefined }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button className="about-toggle-btn" onClick={() => setOpen(!open)}>
        {open ? "Hide details" : "View more details"}
      </button>
      {open && <AboutDetails users = {users}/>}
    </div>
  );
}
