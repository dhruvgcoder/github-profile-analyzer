"use client";

import { GitHubUserSummary } from "@/types/user";
import { UserCard } from "./user-card";
import { EmptyState } from "@/components/shared/empty-state";
import { UsersIcon } from "lucide-react";

interface UserGridProps {
  users: GitHubUserSummary[];
  loading?: boolean;
}

export function UserGrid({ users, loading }: UserGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border bg-card p-5 animate-pulse"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-muted" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </div>
            </div>
            <div className="mt-3 h-4 bg-muted rounded w-full" />
            <div className="mt-4 flex gap-3">
              <div className="h-3 bg-muted rounded w-16" />
              <div className="h-3 bg-muted rounded w-20" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!users.length) {
    return (
      <EmptyState
        icon={UsersIcon}
        title="No profiles found"
        description="Search for a GitHub username to get started."
        actionLabel="Search User"
        actionHref="/search"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {users.map((user, index) => (
        <UserCard key={user._id || user.username} user={user} index={index} />
      ))}
    </div>
  );
}
