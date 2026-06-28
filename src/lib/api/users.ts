import apiClient from "@/lib/api-client";
import { GitHubUser, GitHubUserSummary } from "@/types/user";

export async function fetchUser(username: string): Promise<GitHubUser> {
  const response = await apiClient.get<GitHubUser>(`/user/${username}`);
  return response.data;
}

export async function fetchAllUsers(): Promise<GitHubUserSummary[]> {
  const response = await apiClient.get<GitHubUserSummary[]>("/user/all");
  return response.data;
}

export async function storeUser(username: string): Promise<GitHubUser> {
  const response = await apiClient.post<GitHubUser>(`/user/${username}`);
  return response.data;
}
