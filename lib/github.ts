/**
 * The star count behind the header's GitHub button.
 *
 * Fetched at build (and, where the host supports revalidation, refreshed once
 * a day) so no visitor's browser ever calls the GitHub API: the unauthenticated
 * limit is per client IP and shared with every other site doing the same, so a
 * client-side fetch fails silently on busy networks. Here one fetch serves
 * every page. Set `GITHUB_TOKEN` in the build environment to lift the build
 * machine's own limit; it is optional.
 *
 * Returns `null` when anything goes wrong. The button then shows the icon and
 * "Star" with no number — never a stale or made-up count.
 *
 * The number is a fact about the repo and ships alone (D27, company repo):
 * no "and counting", no "join N developers".
 */

export const GITHUB_REPO = "invana/invana";
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`;

export async function getGithubStars(): Promise<number | null> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "invana.github.io",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
      headers,
      next: { revalidate: 86_400 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { stargazers_count?: unknown };
    return typeof data.stargazers_count === "number" ? data.stargazers_count : null;
  } catch {
    return null;
  }
}

/** 180 → "180", 1_240 → "1.2k", 12_400 → "12k". */
export function formatStars(n: number): string {
  if (n < 1000) return String(n);
  const k = n / 1000;
  return `${k < 10 ? k.toFixed(1).replace(/\.0$/, "") : Math.round(k)}k`;
}
