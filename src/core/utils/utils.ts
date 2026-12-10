export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("");
}
