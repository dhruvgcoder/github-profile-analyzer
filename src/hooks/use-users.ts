"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchUser, fetchAllUsers, storeUser } from "@/lib/api/users";

export function useAllUsers() {
  return useQuery({
    queryKey: ["users", "all"],
    queryFn: fetchAllUsers,
    staleTime: 60000,
  });
}

export function useUser(username: string) {
  return useQuery({
    queryKey: ["users", username],
    queryFn: () => fetchUser(username),
    enabled: !!username,
    staleTime: 60000,
  });
}

export function useStoreUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (username: string) => storeUser(username),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.setQueryData(["users", data.username], data);
    },
  });
}
