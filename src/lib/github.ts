import { cacheLife } from "next/cache";
import { site } from "@/content/site";

export type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  pushed_at: string;
  stargazers_count: number;
  fork: boolean;
};

/** Public repos, newest push first. Cached and refreshed hourly; never throws. */
export async function getRecentRepos(limit = 6): Promise<Repo[] | null> {
  "use cache";
  cacheLife("hours");
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(
      `https://api.github.com/users/${site.githubUser}/repos?sort=pushed&per_page=30&type=owner`,
      { headers },
    );
    if (!res.ok) return null;
    const repos = (await res.json()) as Repo[];
    return repos.filter((r) => !r.fork && r.name !== site.githubUser).slice(0, limit);
  } catch {
    return null;
  }
}
