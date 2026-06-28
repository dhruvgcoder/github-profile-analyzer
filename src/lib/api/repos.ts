import apiClient from "@/lib/api-client";
import { GitHubRepo } from "@/types/repo";

export async function fetchRepos(username: string): Promise<GitHubRepo[]> {
  const response = await apiClient.get<GitHubRepo[]>(`/user/${username}/repos`);
  return response.data;
}

export async function storeRepos(username: string): Promise<{ message: string; count: number }> {
  const response = await apiClient.post<{ message: string; count: number }>(
    `/user/${username}/repos`
  );
  return response.data;
}
