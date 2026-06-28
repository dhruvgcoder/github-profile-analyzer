"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useStoreRepos } from "@/hooks/use-repos";
import { toast } from "sonner";
import { RefreshCw } from "lucide-react";

interface ReposActionsProps {
  username: string;
}

export function ReposActions({ username }: ReposActionsProps) {
  const { mutateAsync: storeRepos, isPending } = useStoreRepos();
  const [hasFetched, setHasFetched] = useState(false);

  const handleFetch = async () => {
    try {
      const result = await storeRepos(username);
      setHasFetched(true);
      toast.success(
        `Successfully fetched ${result.count} repositories for @${username}`
      );
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to fetch repositories"
      );
    }
  };

  return (
    <Button onClick={handleFetch} disabled={isPending} variant="outline">
      <RefreshCw
        className={`w-4 h-4 mr-1.5 ${isPending ? "animate-spin" : ""}`}
      />
      {isPending
        ? "Fetching..."
        : hasFetched
        ? "Re-fetch Repositories"
        : "Fetch Repositories"}
    </Button>
  );
}
