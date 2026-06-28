"use client";

import { useParams } from "next/navigation";
import { useRepos } from "@/hooks/use-repos";
import { RepoTable } from "@/components/repos/repo-table";
import { ReposActions } from "@/components/repos/repos-actions";
import { LanguageChart } from "@/components/repos/language-chart";
import { motion } from "framer-motion";
import { GitFork, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ReposPage() {
  const { username } = useParams<{ username: string }>();
  const { data: repos, isLoading } = useRepos(username);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Link href={`/users/${username}`} className="hover:text-foreground transition-colors">
              @{username}
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">Repositories</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <GitFork className="w-6 h-6 text-primary" />
            Repositories
            {repos && (
              <span className="text-lg font-normal text-muted-foreground">
                ({repos.length})
              </span>
            )}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/users/${username}`}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-1.5" />
              Back to Profile
            </Button>
          </Link>
          <ReposActions username={username} />
        </div>
      </motion.div>

      {repos && repos.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RepoTable repos={repos} loading={isLoading} />
          </div>
          <div>
            <LanguageChart repos={repos} />
          </div>
        </div>
      )}

      {(!repos || repos.length === 0) && !isLoading && (
        <div className="lg:col-span-2">
          <RepoTable repos={repos || []} loading={isLoading} />
        </div>
      )}
    </div>
  );
}
