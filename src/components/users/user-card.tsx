"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Users,
  GitFork,
  MapPin,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { GitHubUserSummary } from "@/types/user";

interface UserCardProps {
  user: GitHubUserSummary;
  index: number;
}

export function UserCard({ user, index }: UserCardProps) {
  const initials = (user.name || user.username)
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group rounded-xl border bg-card p-5 transition-all duration-200 hover:shadow-lg hover:border-primary/20"
    >
      <div className="flex items-start gap-4">
        <Avatar className="w-12 h-12 ring-2 ring-muted group-hover:ring-primary/20 transition-all">
          <AvatarImage src={user.avatar_url} alt={user.username} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">
            {user.name || user.username}
          </h3>
          <p className="text-sm text-muted-foreground truncate">
            @{user.username}
          </p>
        </div>
      </div>

      {user.bio && (
        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
          {user.bio}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-3">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Users className="w-3.5 h-3.5" />
          <span>{user.followers}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <GitFork className="w-3.5 h-3.5" />
          <span>{user.public_repos} repos</span>
        </div>
        {user.location && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="w-3.5 h-3.5" />
            <span className="truncate max-w-[100px]">{user.location}</span>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t flex gap-2">
        <Link href={`/users/${user.username}`} className="flex-1">
          <Button variant="default" size="sm" className="w-full">
            View Profile
          </Button>
        </Link>
        <Link
          href={`https://github.com/${user.username}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="outline" size="icon">
            <ExternalLink className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
