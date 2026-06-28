"use client";

import { useAllUsers } from "@/hooks/use-users";
import { StatsCard } from "@/components/shared/stats-card";
import { UserCard } from "@/components/users/user-card";
import { motion } from "framer-motion";
import {
  Users,
  GitFork,
  UserPlus,
  Activity,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const { data: users, isLoading } = useAllUsers();

  const totalUsers = users?.length ?? 0;
  const totalRepos = users?.reduce(
    (sum, u) => sum + (u.public_repos || 0),
    0
  ) ?? 0;
  const recentUsers = users?.slice(0, 4) ?? [];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Overview of stored GitHub profiles
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Users"
          value={totalUsers}
          icon={Users}
          trend="neutral"
        />
        <StatsCard
          title="Total Repositories"
          value={totalRepos}
          icon={GitFork}
          trend="neutral"
        />
        <StatsCard
          title="Recently Added"
          value={recentUsers.length}
          icon={UserPlus}
          description="Latest profiles"
        />
        <StatsCard
          title="Status"
          value="Active"
          icon={Activity}
          description="System operational"
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Recently Added Profiles</h2>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="rounded-xl border bg-card p-5">
                <div className="flex items-start gap-4">
                  <Skeleton className="w-12 h-12 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : recentUsers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentUsers.map((user, index) => (
              <UserCard key={user._id || user.username} user={user} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
            <p>No profiles yet. Search for a GitHub user to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
