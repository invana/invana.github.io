"use client";

import { useEffect, useState } from "react";
import { GITHUB_REPO, GITHUB_REPO_URL } from "@/lib/github";

/**
 * This week's activity on the main repo, fetched live from the visitor's
 * browser on every page load: the commit count for the last 7 days, and the
 * lines added and removed in GitHub's current calendar week.
 *
 * Nothing is fetched at build time. Every failure hides the line (a GitHub
 * error, the 60-an-hour unauthenticated rate limit, stats GitHub is still
 * computing), and so does a quiet week: under `MIN_COMMITS` it would undersell
 * the project rather than show it is active. It renders nothing until the
 * numbers arrive; the label beside it sets the row's height, so nothing below moves.
 */

const API = `https://api.github.com/repos/${GITHUB_REPO}`;
const MIN_COMMITS = 10;
/** GitHub answers 202 while it computes repository stats; ask once more after this. */
const STATS_RETRY_MS = 3000;

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

interface Activity {
  commits: number;
  /** `true` when the count hit the page size, so it is a floor. */
  more: boolean;
  added?: number;
  removed?: number;
}

async function weekCommits(signal: AbortSignal): Promise<Pick<Activity, "commits" | "more">> {
  const since = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString();
  const res = await fetch(`${API}/commits?sha=main&since=${since}&per_page=100`, { signal });
  if (!res.ok) throw new Error(`commits ${res.status}`);
  const list = (await res.json()) as unknown[];
  return { commits: list.length, more: list.length === 100 };
}

/** The current calendar week's [added, removed], or `undefined` while GitHub is still computing. */
async function weekLines(signal: AbortSignal, retry = true): Promise<[number, number] | undefined> {
  const res = await fetch(`${API}/stats/code_frequency`, { signal });
  if (res.status === 202 && retry) {
    await new Promise((r) => setTimeout(r, STATS_RETRY_MS));
    return weekLines(signal, false);
  }
  if (res.status !== 200) return undefined;
  const weeks = (await res.json()) as [number, number, number][];
  const last = weeks.at(-1);
  return last ? [last[1], Math.abs(last[2])] : undefined;
}

export function RepoActivity() {
  const [activity, setActivity] = useState<Activity | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    weekCommits(ctrl.signal)
      .then(async (c) => {
        if (c.commits < MIN_COMMITS) return;
        setActivity(c);
        const lines = await weekLines(ctrl.signal).catch(() => undefined);
        if (lines) setActivity({ ...c, added: lines[0], removed: lines[1] });
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  if (!activity) return null;
  const lines = activity.added !== undefined && activity.removed !== undefined;

  return (
    <a
      href={`${GITHUB_REPO_URL}/commits/main`}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground"
    >
      <span className="relative inline-flex size-1.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
        <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
      </span>
      <span>
        {activity.commits}
        {activity.more ? "+" : ""} commits
      </span>
      {lines && (
        <span>
          · <span className="text-primary">+{compact.format(activity.added!)}</span> /{" "}
          <span className="text-destructive">−{compact.format(activity.removed!)}</span> lines
        </span>
      )}
      <span>this week</span>
    </a>
  );
}
