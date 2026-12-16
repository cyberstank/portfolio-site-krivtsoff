// The one place the GitHub username is read; every GitHub link on the site is built from it. The key must
// stay spelled out in full — Next.js only inlines literal `process.env.NEXT_PUBLIC_*` reads.
/** GitHub username of the site's author. */
export const githubUsername = process.env.NEXT_PUBLIC_GITHUB_PROFILE;

/** URL of the author's GitHub profile. */
export const githubProfileUrl = `https://github.com/${githubUsername}`;

/**
 * Builds the URL of one of the author's GitHub repositories.
 * @param repo - Repository name, optionally followed by a path or `#anchor`.
 * @returns Absolute repository URL.
 */
export const githubRepoUrl = (repo: string): string =>
  `${githubProfileUrl}/${repo}`;
