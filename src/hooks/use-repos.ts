"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchRepos, storeRepos } from "@/lib/api/repos";

export function useRepos(username: string) {
  return useQuery({
    queryKey: ["repos", username],
    queryFn: () => fetchRepos(username),
    enabled: !!username,
    staleTime: 60000,
  });
}

export function useStoreRepos() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (username: string) => storeRepos(username),
    onSuccess: (_data, username) => {
      queryClient.invalidateQueries({ queryKey: ["repos", username] });
    },
  });
}
