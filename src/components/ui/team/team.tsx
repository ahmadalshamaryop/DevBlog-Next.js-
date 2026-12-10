import { Author } from "@/core/utils/mock-data";
import "./team.css";
import Avatar from "../avatar/avatar";

export default function Team({ authors }: { authors: Author[] }) {
  return (
    <div className="team">
      <h2 className="team-title">The team</h2>
      <ul className="team-list">
        {authors.map((author) => (
          <li key={author.id} className="team-member">
            <Avatar id={author.id} name={author.name} size={42} />
            <span className="team-name">{author.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
