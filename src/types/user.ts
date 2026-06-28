export interface GitHubUser {
  _id: string;
  username: string;
  name: string;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  followers: number;
  following: number;
  public_repos: number;
  company: string | null;
  location: string | null;
  blog: string | null;
  email: string | null;
  twitter_username: string | null;
  created_at: string;
  updated_at: string;
  fetched_at: string;
}

export interface GitHubUserSummary {
  _id: string;
  username: string;
  name: string;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  fetched_at: string;
}

export interface DashboardStats {
  total_users: number;
  total_repositories: number;
  recent_users: GitHubUserSummary[];
}
