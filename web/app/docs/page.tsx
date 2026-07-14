import { redirect } from "next/navigation";
import { products } from "@/lib/products";

export default function DocsIndex() {
  redirect(`/docs/${products[0].id}/latest`);
}
