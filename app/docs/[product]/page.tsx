import { notFound, redirect } from "next/navigation";
import { getProduct } from "@/lib/products";

export default async function ProductIndex(props: {
  params: Promise<{ product: string }>;
}) {
  const { product } = await props.params;
  if (!getProduct(product)) notFound();
  redirect(`/docs/${product}/latest`);
}
