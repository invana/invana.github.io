import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/dk";
import { listMarketingProducts } from "@/lib/marketing-products";

export const metadata = {
  title: "Products",
  description: "The products that make up the Invana platform.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-4xl font-light tracking-tight sm:text-5xl">
        Products
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        The products that make up the Invana platform.
      </p>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {listMarketingProducts().map((p) => (
          <Link key={p.id} href={`/products/${p.id}`} className="group">
            <Card className="relative h-full overflow-hidden p-2 transition-colors group-hover:border-primary/50">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
              <CardHeader>
                <div className="mb-2 flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                  <p.icon className="size-5" />
                </div>
                <CardTitle className="text-lg">{p.name}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {p.tagline}
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
