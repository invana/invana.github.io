import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Use-cases. JSON files under content/use-cases/ are an implementation detail of
 * this module — components only call getUseCases() / getUseCase(). Swap for an
 * API later by changing only here.
 *
 * `visualization` is intentionally a descriptor, not a rendered chart — the real
 * visuals are pending a spec, so detail pages render a labelled placeholder.
 */
export interface UseCaseViz {
  type: "placeholder" | "image" | "embed";
  kind?: string;
  note?: string;
  src?: string;
}
export interface UseCase {
  slug: string;
  title: string;
  summary: string;
  category: string;
  hero: { eyebrow: string; accent?: string };
  visualization: UseCaseViz;
  explanation: string;
  relatedDocs: { label: string; href: string }[];
}

const DIR = path.join(process.cwd(), "content/use-cases");

function readAll(): UseCase[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as UseCase);
}

export function getUseCases(): UseCase[] {
  return readAll().sort((a, b) => a.title.localeCompare(b.title));
}

export function getUseCase(slug: string): UseCase | undefined {
  return readAll().find((u) => u.slug === slug);
}
