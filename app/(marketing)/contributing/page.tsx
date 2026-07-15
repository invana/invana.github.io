import { Button } from "@/components/dk";

export const metadata = {
  title: "Contributing",
  description: "How to contribute to Invana.",
};

export default function ContributingPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Contributing
      </h1>
      <p className="mt-4 text-muted-foreground">
        A full contribution guide is coming soon.
      </p>

      <div className="mt-10">
        <Button asChild size="lg" variant="outline">
          <a href="https://github.com/invana" target="_blank" rel="noreferrer">
            View our GitHub
          </a>
        </Button>
      </div>
    </div>
  );
}
