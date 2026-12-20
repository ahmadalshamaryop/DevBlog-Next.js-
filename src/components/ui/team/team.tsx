import "./team.css";
import Avatar from "../avatar/avatar";
import { UserI } from "@/core/interfaces/user.interface";

export default function Team({ users }: { users: UserI[] | undefined }) {
  return (
    <div className="team">
      <h2 className="team-title">The team</h2>
      <ul className="team-list">
        {users!.map((user) => (
          <li key={user.id} className="team-member">
            <Avatar id={user.id} name={user.name} size={42} />
            <span className="team-name">{user.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
