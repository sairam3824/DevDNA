import { Octokit } from 'octokit';

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

export interface GitHubRepo {
  name: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  description: string | null;
  topics: string[];
  created_at: string;
  updated_at: string;
  size: number;
  html_url: string;
}

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface RepoLanguages {
  [language: string]: number;
}

export async function fetchUserProfile(username: string): Promise<GitHubUser> {
  try {
    const { data } = await octokit.rest.users.getByUsername({ username });
    return data as GitHubUser;
  } catch (error) {
    throw new Error(`Failed to fetch user profile: ${error}`);
  }
}

export async function fetchUserRepos(username: string): Promise<GitHubRepo[]> {
  try {
    const repos: GitHubRepo[] = [];
    let page = 1;
    let hasMore = true;

    while (hasMore && page <= 10) { // Limit to 10 pages (1000 repos max)
      const { data } = await octokit.rest.repos.listForUser({
        username,
        per_page: 100,
        page,
        sort: 'updated',
      });

      if (data.length === 0) {
        hasMore = false;
      } else {
        repos.push(...(data as GitHubRepo[]));
        page++;
      }
    }

    return repos;
  } catch (error) {
    throw new Error(`Failed to fetch repos: ${error}`);
  }
}

export async function fetchRepoLanguages(
  username: string,
  repoName: string
): Promise<RepoLanguages> {
  try {
    const { data } = await octokit.rest.repos.listLanguages({
      owner: username,
      repo: repoName,
    });
    return data;
  } catch (error) {
    return {};
  }
}

export async function fetchRepoReadme(
  username: string,
  repoName: string
): Promise<string> {
  try {
    const { data } = await octokit.rest.repos.getReadme({
      owner: username,
      repo: repoName,
    });
    
    // Decode base64 content
    const content = Buffer.from(data.content, 'base64').toString('utf-8');
    return content;
  } catch (error) {
    return '';
  }
}

export async function fetchAllGitHubData(username: string) {
  const user = await fetchUserProfile(username);
  const repos = await fetchUserRepos(username);

  // Fetch languages for all repos
  const reposWithLanguages = await Promise.all(
    repos.map(async (repo) => {
      const languages = await fetchRepoLanguages(username, repo.name);
      return { ...repo, languages };
    })
  );

  // Fetch README for top 10 repos by stars
  const topRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 10);

  const readmes = await Promise.all(
    topRepos.map(async (repo) => ({
      repo: repo.name,
      content: await fetchRepoReadme(username, repo.name),
    }))
  );

  return {
    user,
    repos: reposWithLanguages,
    readmes,
  };
}
