"use client";
import "./about-details.css";
import { UserI } from "@/core/interfaces/user.interface";

export default function AboutDetails({
  users,
}: {
  users: UserI[] | undefined;
}) {
  return (
    <div className="about-details">
      <h2>Who writes here</h2>
      <ul className="about-authors">
        {users!.map((user) => (
          <li key={user.id} className="about-author">
            <div>
              <p className="about-author-name">{user.name}</p>
              <p className="about-author-role">{user.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
