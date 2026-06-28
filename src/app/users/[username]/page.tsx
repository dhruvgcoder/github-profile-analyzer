"use client";

import { useParams } from "next/navigation";
import { useUser } from "@/hooks/use-users";
import { useRepos } from "@/hooks/use-repos";
import { UserProfile } from "@/components/users/user-profile";
import { LanguageChart } from "@/components/repos/language-chart";
import { ReposActions } from "@/components/repos/repos-actions";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  GitFork,
  ArrowUpRight,
  Star,
  ExternalLink,
} from "lucide-react";
import { useMemo } from "react";

export default function UserDetailPage() {
  const { username } = useParams<{ username: string }>();
  const { data: user, isLoading: userLoading } = useUser(username);
  const { data: repos } = useRepos(username);

  const topStarred = useMemo(() => {
    if (!repos) return [];
    return [...repos]
      .sort((a, b) => b.stars - a.stars)
      .slice(0, 5);
  }, [repos]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <UserProfile user={user} loading={userLoading} />

      <div className="flex flex-wrap gap-3">
        <Link href={`/users/${username}/repos`}>
          <Button variant="outline">
            <GitFork className="w-4 h-4 mr-1.5" />
            View Repositories
            {repos && ` (${repos.length})`}
          </Button>
        </Link>
        <ReposActions username={username} />
        {user && (
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline">
              <ExternalLink className="w-4 h-4 mr-1.5" />
              GitHub Profile
            </Button>
          </a>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {repos && repos.length > 0 && <LanguageChart repos={repos} />}

        {topStarred.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-xl border bg-card p-5"
          >
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500" />
              Most Starred Repositories
            </h3>
            <div className="space-y-3">
              {topStarred.map((repo, index) => (
                <a
                  key={repo._id || repo.repo_id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-muted transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs text-muted-foreground w-5 shrink-0">
                      #{index + 1}
                    </span>
                    <span className="text-sm font-medium truncate">
                      {repo.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="w-3 h-3" />
                      {repo.stars}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
