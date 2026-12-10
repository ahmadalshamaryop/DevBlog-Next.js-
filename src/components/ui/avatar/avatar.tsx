import { getInitials } from "@/core/utils/utils";
import "./avatar.css";

const colors = ["#4f46e5", "#0ea5e9", "#f59e0b", "#10b981"];

export default function Avatar({
  id,
  name,
  size = 24,
}: {
  id: number;
  name: string;
  size?: number;
}) {
  return (
    <span
      className="avatar"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: colors[(id - 1) % colors.length],
      }}
    >
      {getInitials(name)}
    </span>
  );
}
