import type { Metadata } from "next";
import { Suspense } from "react";
import { getUsers } from "./users-apis.service";
import UsersPage from "./users-page";

export const metadata: Metadata = {
  title: "Users - devblog",
  description: "Manage devblog users.",
};

export default function Page() {
  return (
    <Suspense fallback={<p className="container">Loading users...</p>}>
      <UsersData />
    </Suspense>
  );
}

async function UsersData() {
  const { users, error } = await getUsers();
  
  return <UsersPage initialUsers={users} error={error} />;
}
