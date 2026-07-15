import Link from "next/link";
import { Badge, Card, CardHeader, CardTitle, CardDescription } from "@/components/dk";
import { getUseCases } from "@/lib/use-cases";

export const metadata = { title: "Use cases" };

export default function UseCasesIndex() {
  const useCases = getUseCases();
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Use cases</h1>
      <p className="mt-4 text-muted-foreground">
        What you can build with Invana.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {useCases.map((u) => (
          <Link key={u.slug} href={`/use-cases/${u.slug}`}>
            <Card className="h-full transition-colors hover:border-primary">
              <CardHeader>
                <Badge variant="secondary" className="w-fit">
                  {u.category}
                </Badge>
                <CardTitle className="mt-2">{u.title}</CardTitle>
                <CardDescription>{u.summary}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
