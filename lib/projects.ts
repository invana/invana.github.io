/**
 * Open-source project registry. Kept here so the opensource page reads from one
 * place; add a project by adding an entry.
 */
export interface OpenSourceProject {
  name: string;
  description: string;
  repo: string;
}

export const projects: OpenSourceProject[] = [
  {
    name: "invana-studio",
    description: "User interface for analysing graph data.",
    repo: "https://github.com/invana/invana-studio",
  },
  {
    name: "invana-engine",
    description: "Python and GraphQL API for graph computing.",
    repo: "https://github.com/invana/invana-engine",
  },
  {
    name: "invana-worker",
    description: "Python API for performing graph computing tasks.",
    repo: "https://github.com/invana/invana-worker",
  },
];

export function getProjects(): OpenSourceProject[] {
  return projects;
}
