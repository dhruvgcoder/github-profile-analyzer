"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useAllUsers } from "@/hooks/use-users";
import { UserGrid } from "@/components/users/user-grid";
import { SearchInput } from "@/components/shared/search-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users } from "lucide-react";

export default function UsersPage() {
  const { data: users, isLoading } = useAllUsers();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const filtered = useMemo(() => {
    if (!users) return [];

    let result = [...users];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (u) =>
          u.username.toLowerCase().includes(q) ||
          (u.name || "").toLowerCase().includes(q) ||
          (u.bio || "").toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "name":
        result.sort((a, b) => (a.name || a.username).localeCompare(b.name || b.username));
        break;
      case "followers":
        result.sort((a, b) => b.followers - a.followers);
        break;
      case "repos":
        result.sort((a, b) => b.public_repos - a.public_repos);
        break;
      case "recent":
        result.sort(
          (a, b) =>
            new Date(b.fetched_at || b._id).getTime() -
            new Date(a.fetched_at || a._id).getTime()
        );
        break;
    }

    return result;
  }, [users, search, sortBy]);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3">
          <Users className="w-6 h-6 text-primary" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">User Profiles</h1>
            <p className="text-muted-foreground text-sm">
              {users ? `${users.length} profile${users.length !== 1 ? "s" : ""} stored` : "Loading..."}
            </p>
          </div>
        </div>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-3">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by name or username..."
          className="flex-1"
        />
        <Select value={sortBy} onValueChange={(val) => val && setSortBy(val)}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="followers">Followers</SelectItem>
            <SelectItem value="repos">Repositories</SelectItem>
            <SelectItem value="recent">Recently Added</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <UserGrid users={filtered} loading={isLoading} />
    </div>
  );
}
