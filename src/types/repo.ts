export interface GitHubRepo {
  _id: string;
  username: string;
  repo_id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stars: number;
  forks: number;
  size: number;
  topics: string[];
  license: string | null;
  visibility: string;
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
}

export interface LanguageStats {
  language: string;
  count: number;
  percentage: number;
}
