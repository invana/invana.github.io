import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/dk";

/**
 * MDX component map for docs. Fumadocs' content components + live @invana/ui
 * components, so MDX authors can drop `<Button>`, `<Card>`, etc. straight into a
 * doc page (they render as client islands via the @/components/dk boundary).
 */
export function getMDXComponents(extra?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Button,
    Badge,
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
    Tabs,
    TabsList,
    TabsTrigger,
    TabsContent,
    ...extra,
  };
}
