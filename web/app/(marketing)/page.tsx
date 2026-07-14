import Link from "next/link";
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/dk";
import { listProducts } from "@/lib/products";

const features = [
  {
    title: "Ontology-driven",
    body: "Model entities, relationships, and rules on top of your existing graph.",
  },
  {
    title: "Explainable",
    body: "Trace every result through paths, rules, and changes — no black boxes.",
  },
  {
    title: "Simulate",
    body: "Branch graph states and analyze impact before you act.",
  },
  {
    title: "Any graph DB",
    body: "Neo4j, JanusGraph, ArcadeDB via a unified query layer.",
  },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-20">
        <Badge variant="secondary">✦ Explainable by design</Badge>
        <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight">
          Build intelligence into your systems
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Invana is an ontology-driven data operating system to model, simulate,
          and understand complex systems — without black boxes.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/docs/invana/latest">Read the docs</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/use-cases">See use cases</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Card key={f.title}>
              <CardHeader>
                <CardTitle className="text-base">{f.title}</CardTitle>
                <CardDescription>{f.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24">
        <h2 className="mb-6 text-2xl font-bold">Products</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {listProducts().map((p) => (
            <Card key={p.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {p.name}
                  <Badge variant="secondary">v{p.latest}</Badge>
                </CardTitle>
                <CardDescription>{p.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/docs/${p.id}/latest`}>Open docs</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
