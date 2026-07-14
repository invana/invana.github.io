import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

/** Shared Fumadocs layout options (docs routes only). */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="font-semibold">
          Invana <span className="text-fd-muted-foreground">Docs</span>
        </span>
      ),
      url: "/",
    },
    githubUrl: "https://github.com/invana",
  };
}
