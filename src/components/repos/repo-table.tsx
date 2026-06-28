"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/shared/search-input";
import { EmptyState } from "@/components/shared/empty-state";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Star,
  GitFork,
  Folder,
  ExternalLink,
  ArrowUpDown,
  Download,
} from "lucide-react";
import { GitHubRepo } from "@/types/repo";


interface RepoTableProps {
  repos: GitHubRepo[];
  loading?: boolean;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "bg-blue-500",
  JavaScript: "bg-yellow-400",
  Python: "bg-green-500",
  Go: "bg-cyan-500",
  Rust: "bg-orange-600",
  Java: "bg-red-500",
  "C++": "bg-pink-500",
  C: "bg-gray-500",
  Ruby: "bg-red-600",
  PHP: "bg-purple-500",
  Swift: "bg-orange-500",
  Kotlin: "bg-violet-500",
  Dart: "bg-teal-500",
  HTML: "bg-orange-400",
  CSS: "bg-blue-400",
  Shell: "bg-green-600",
  Dockerfile: "bg-blue-600",
};

function getLanguageColor(lang: string | null): string {
  if (!lang) return "bg-gray-400";
  return LANGUAGE_COLORS[lang] || "bg-gray-400";
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} KB`;
  return `${(bytes / 1024).toFixed(1)} MB`;
}

export function RepoTable({ repos, loading }: RepoTableProps) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"stars" | "name" | "forks" | "created">("stars");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [languageFilter, setLanguageFilter] = useState<string>("all");

  const languages = useMemo(() => {
    const langs = new Set<string>();
    repos.forEach((r) => r.language && langs.add(r.language));
    return Array.from(langs).sort();
  }, [repos]);

  const filtered = useMemo(() => {
    let result = [...repos];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          (r.description || "").toLowerCase().includes(q)
      );
    }

    if (languageFilter !== "all") {
      result = result.filter((r) => r.language === languageFilter);
    }

    result.sort((a, b) => {
      const multiplier = sortOrder === "asc" ? 1 : -1;
      switch (sortBy) {
        case "stars":
          return (a.stars - b.stars) * multiplier;
        case "forks":
          return (a.forks - b.forks) * multiplier;
        case "name":
          return a.name.localeCompare(b.name) * multiplier;
        case "created":
          return (
            (new Date(a.created_at).getTime() -
              new Date(b.created_at).getTime()) *
            multiplier
          );
        default:
          return 0;
      }
    });

    return result;
  }, [repos, search, sortBy, sortOrder, languageFilter]);

  const toggleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  const exportCSV = () => {
    const headers = [
      "Name",
      "Description",
      "Language",
      "Stars",
      "Forks",
      "Size",
      "Created",
      "URL",
    ];
    const rows = filtered.map((r) => [
      `"${r.name}"`,
      `"${(r.description || "").replace(/"/g, '""')}"`,
      `"${r.language || ""}"`,
      r.stars,
      r.forks,
      r.size,
      new Date(r.created_at).toISOString().split("T")[0],
      `"${r.html_url}"`,
    ]);

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join(
      "\n"
    );
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "repositories.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="rounded-xl border bg-card">
        <div className="p-4 space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 bg-muted rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!repos.length) {
    return (
      <EmptyState
        icon={Folder}
        title="No repositories found"
        description="Fetch repositories to see them listed here."
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-1 flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search repositories..."
            className="w-full sm:w-64"
          />
          <Select value={languageFilter} onValueChange={(val) => val && setLanguageFilter(val)}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Languages</SelectItem>
              {languages.map((lang) => (
                <SelectItem key={lang} value={lang}>
                  {lang}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button variant="outline" size="sm" onClick={exportCSV}>
          <Download className="w-4 h-4 mr-1.5" />
          Export CSV
        </Button>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <button
                  onClick={() => toggleSort("name")}
                  className="flex items-center gap-1 hover:text-foreground transition-colors"
                >
                  Name
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </TableHead>
              <TableHead className="hidden md:table-cell">Description</TableHead>
              <TableHead>Language</TableHead>
              <TableHead>
                <button
                  onClick={() => toggleSort("stars")}
                  className="flex items-center gap-1 hover:text-foreground transition-colors"
                >
                  Stars
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </TableHead>
              <TableHead>
                <button
                  onClick={() => toggleSort("forks")}
                  className="flex items-center gap-1 hover:text-foreground transition-colors"
                >
                  Forks
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </TableHead>
              <TableHead className="hidden lg:table-cell">Size</TableHead>
              <TableHead className="hidden lg:table-cell">
                <button
                  onClick={() => toggleSort("created")}
                  className="flex items-center gap-1 hover:text-foreground transition-colors"
                >
                  Created
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((repo) => (
              <TableRow key={repo._id || repo.repo_id}>
                <TableCell className="font-medium">
                  <span className="flex items-center gap-2">
                    <Folder className="w-4 h-4 text-muted-foreground shrink-0" />
                    <span className="truncate max-w-[150px] sm:max-w-[200px]">
                      {repo.name}
                    </span>
                  </span>
                </TableCell>
                <TableCell className="hidden md:table-cell text-sm text-muted-foreground max-w-[250px] truncate">
                  {repo.description || "-"}
                </TableCell>
                <TableCell>
                  {repo.language ? (
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${getLanguageColor(repo.language)}`}
                      />
                      <span className="text-xs">{repo.language}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">-</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-3.5 h-3.5 text-muted-foreground" />
                    {repo.stars}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm">
                    <GitFork className="w-3.5 h-3.5 text-muted-foreground" />
                    {repo.forks}
                  </div>
                </TableCell>
                <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                  {formatSize(repo.size)}
                </TableCell>
                <TableCell className="hidden lg:table-cell text-sm text-muted-foreground whitespace-nowrap">
                  {new Date(repo.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </TableCell>
                <TableCell>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open on GitHub"
                  >
                    <Button variant="ghost" size="icon">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </a>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <p className="text-xs text-muted-foreground">
        Showing {filtered.length} of {repos.length} repositories
      </p>
    </motion.div>
  );
}
