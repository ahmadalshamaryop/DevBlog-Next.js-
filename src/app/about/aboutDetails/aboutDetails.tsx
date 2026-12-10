"use client";

import { useEffect, useState } from "react";
import "./about-details.css";
import { Author } from "@/core/utils/mock-data";

export default function AboutDetails() {
  const [authors, setAuthors] = useState<Author[]>([]);

  useEffect(() => {
    fetch("/api/authors")
      .then((res) => res.json())
      .then((data) => setAuthors(data));
  }, []);

  return (
    <div className="about-details">
      <h2>Who writes here</h2>
      <ul className="about-authors">
        {authors.map((author) => (
          <li key={author.id} className="about-author">
            {/* <Avatar id={author.id} name={author.name} size={40} /> */}
            <div>
              <p className="about-author-name">{author.name}</p>
              <p className="about-author-role">{author.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
