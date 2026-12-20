"use client";

import { useState } from "react";
import Button from "@/components/ui/button/button";
import type { UserI } from "@/core/interfaces/user.interface";
import { UserStatus, Role } from "@/core/enums/user.enm";
import { approveUser, rejectUser, deleteUser } from "./users-apis.service";
import "./users.css";

type UserAction = "approve" | "reject" | "delete";

interface UsersPageProps {
  initialUsers?: UserI[];
  error?: string;
}

const statusNames: Record<UserStatus, string> = {
  [UserStatus.PENDING]: "Pending",
  [UserStatus.APPROVED]: "Approved",
  [UserStatus.REJECTED]: "Rejected",
};

const roleNames: Record<Role, string> = {
  [Role.USER]: "User",
  [Role.ADMIN]: "Admin",
};

const actions = {
  approve: approveUser,
  reject: rejectUser,
  delete: deleteUser,
};

export default function UsersPage({
  initialUsers = [],
  error: initialError = "",
}: UsersPageProps) {
  const [users, setUsers] = useState(initialUsers);
  const [error, setError] = useState(initialError);
  const [busyUserId, setBusyUserId] = useState<number | null>(null);

  async function handleAction(user: UserI, action: UserAction) {
    if (action === "delete" && !window.confirm(`Delete ${user.username}?`))
      return;

    setError("");
    setBusyUserId(user.id);
    const result = await actions[action](user.id);
    setBusyUserId(null);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (action === "delete") {
      setUsers((list) => list.filter((u) => u.id !== user.id));
    } else {
      const status =
        action === "approve" ? UserStatus.APPROVED : UserStatus.REJECTED;
      setUsers((list) =>
        list.map((u) => (u.id === user.id ? { ...u, status } : u)),
      );
    }
  }

  return (
    <section className="users-page container">
      <header className="users-heading">
        <div>
          <p className="users-eyebrow">Administration</p>
          <h1>Users</h1>
          <p className="users-description">
            Review account requests and manage registered users.
          </p>
        </div>
        <span className="users-count">{users.length} total</span>
      </header>

      {error && (
        <div className="users-alert" role="alert">
          {error}
        </div>
      )}

      <div className="users-table-wrap">
        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={4} className="users-empty">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => {
                const busy = busyUserId === user.id;
                return (
                  <tr key={user.id}>
                    <td>
                      <strong>{user.name}</strong>
                      <span className="users-username">@{user.username}</span>
                    </td>
                    <td>{roleNames[user.role]}</td>
                    <td>
                      <span className={`user-status status-${user.status}`}>
                        {statusNames[user.status]}
                      </span>
                    </td>
                    <td>
                      <div className="users-actions">
                        <Button
                          size="small"
                          disabled={busy || user.status === UserStatus.APPROVED}
                          onClick={() => handleAction(user, "approve")}
                        >
                          Approve
                        </Button>
                        <Button
                          variant="secondary"
                          size="small"
                          disabled={busy || user.status === UserStatus.REJECTED}
                          onClick={() => handleAction(user, "reject")}
                        >
                          Reject
                        </Button>
                        <Button
                          variant="danger"
                          size="small"
                          disabled={busy}
                          onClick={() => handleAction(user, "delete")}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
