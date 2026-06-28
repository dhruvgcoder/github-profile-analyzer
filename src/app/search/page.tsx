"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useStoreUser } from "@/hooks/use-users";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  Search,
  GitBranch,
  Loader2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function SearchPage() {
  const [username, setUsername] = useState("");
  const { mutateAsync: storeUser, isPending } = useStoreUser();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;

    try {
      await storeUser(trimmed);
      toast.success(`Profile @${trimmed} fetched successfully!`);
      router.push(`/users/${trimmed}`);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to fetch user"
      );
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <GitBranch className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Search GitHub User</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Enter a GitHub username to fetch and store their profile data
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g., torvalds"
            className="pl-11 h-12 text-base"
          />
        </div>
        <Button
          type="submit"
          disabled={!username.trim() || isPending}
          className="w-full h-12 text-base"
        >
          {isPending ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Fetching Profile...
            </>
          ) : (
            <>
              Fetch Profile
              <ArrowRight className="w-5 h-5 ml-2" />
            </>
          )}
        </Button>
      </motion.form>

      {isPending && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border bg-card p-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-muted animate-pulse" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-muted rounded w-1/3 animate-pulse" />
              <div className="h-3 bg-muted rounded w-1/4 animate-pulse" />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-3 bg-muted rounded w-full animate-pulse" />
            <div className="h-3 bg-muted rounded w-2/3 animate-pulse" />
          </div>
          <p className="text-xs text-muted-foreground mt-4 flex items-center gap-1.5">
            <Loader2 className="w-3 h-3 animate-spin" />
            Fetching data from GitHub API...
          </p>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl border bg-card p-5"
      >
        <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-green-500" />
          What happens when you search?
        </h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">1.</span>
            The app calls <code className="text-xs bg-muted px-1 py-0.5 rounded">POST /user/:username</code> to fetch data from GitHub
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">2.</span>
            Profile data is stored in the database
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">3.</span>
            You are redirected to the profile detail page
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">4.</span>
            From there, you can fetch and explore repositories
          </li>
        </ul>
      </motion.div>
    </div>
  );
}
