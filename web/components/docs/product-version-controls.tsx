"use client";

import {
  Button,
  Badge,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@invana/ui";
import { ChevronsUpDown, Check } from "lucide-react";
import { listProducts, getProduct } from "@/lib/products";

/**
 * Product switcher + version dropdown for the docs chrome. Built entirely from
 * @invana/ui. Selecting a product/version navigates to that version's overview
 * (safe across versions where a given page may not exist).
 */
export function ProductVersionControls({
  productId,
  version,
}: {
  productId: string;
  version: string;
}) {
  const product = getProduct(productId);
  if (!product) return null;

  return (
    <div className="flex flex-col gap-2">
      {/* Product switcher */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="w-full justify-between">
            <span className="truncate">{product.name}</span>
            <ChevronsUpDown className="size-3.5 opacity-60" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuLabel>Products</DropdownMenuLabel>
          {listProducts().map((p) => (
            <DropdownMenuItem key={p.id} asChild>
              <a href={`/docs/${p.id}/latest`}>
                <span className="flex-1">{p.name}</span>
                {p.id === product.id ? <Check className="size-3.5" /> : null}
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Version dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="w-full justify-between">
            <span>Version {version}</span>
            <ChevronsUpDown className="size-3.5 opacity-60" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuLabel>Version</DropdownMenuLabel>
          {product.versions.map((v) => (
            <DropdownMenuItem key={v.version} asChild>
              <a href={`/docs/${product.id}/${v.version}`}>
                <span className="flex-1">{v.version}</span>
                {v.status ? (
                  <Badge variant="secondary" className="text-[10px]">
                    {v.status}
                  </Badge>
                ) : null}
                {v.version === version ? <Check className="size-3.5" /> : null}
              </a>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <a href={`/docs/${product.id}/latest`}>Latest ({product.latest})</a>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
