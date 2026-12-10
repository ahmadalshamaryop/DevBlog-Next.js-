"use client";

import { useState } from "react";
 import "./about-toggle.css";
import AboutDetails from "../aboutDetails/aboutDetails";

export default function AboutToggle() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button className="about-toggle-btn" onClick={() => setOpen(!open)}>
        {open ? "Hide details" : "View more details"}
      </button>
      {open && <AboutDetails />}
    </div>
  );
}
