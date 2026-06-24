"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { CATEGORIES } from "@/lib/validation";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";

type ProductSidebarProps = {
  maxPrice: number;
  brands: string[];
};

export default function ProductSidebar({ maxPrice, brands }: ProductSidebarProps) {
  const router = useRouter();
  const params = useSearchParams();

  const [search, setSearch] = useState(params.get("search") ?? "");
  const category = params.get("category") ?? "All";
  const brand = params.get("brand") ?? "All";
  const inStock = params.get("inStock") === "true";
  const minPrice = Number(params.get("minPrice") ?? 0);
  const maxPriceFilter = Number(params.get("maxPrice") ?? maxPrice);

  useEffect(() => {
    const timer = setTimeout(() => {
      updateQuery({ search });
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  function updateQuery(next: {
    search?: string;
    category?: string;
    brand?: string;
    inStock?: boolean;
    minPrice?: number;
    maxPrice?: number;
  }) {
    const sp = new URLSearchParams(params.toString());
    const s = next.search ?? search;
    const c = next.category ?? category;
    const b = next.brand ?? brand;
    const stock = next.inStock ?? inStock;
    const min = next.minPrice ?? minPrice;
    const max = next.maxPrice ?? maxPriceFilter;

    if (s) sp.set("search", s);
    else sp.delete("search");

    if (c && c !== "All") sp.set("category", c);
    else sp.delete("category");

    if (b && b !== "All") sp.set("brand", b);
    else sp.delete("brand");

    if (stock) sp.set("inStock", "true");
    else sp.delete("inStock");

    if (min > 0) sp.set("minPrice", String(min));
    else sp.delete("minPrice");

    if (max < maxPrice) sp.set("maxPrice", String(max));
    else sp.delete("maxPrice");

    router.push(`/?${sp.toString()}#products`, { scroll: false });
  }

  return (
    <aside className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="pl-9"
        />
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Categories
        </h3>
        <div className="mt-3 space-y-2.5">
          {["All", ...CATEGORIES].map((c) => (
            <label
              key={c}
              className="flex cursor-pointer items-center gap-2.5 text-sm"
            >
              <Checkbox
                checked={category === c}
                onCheckedChange={() => updateQuery({ category: c })}
              />
              <span
                className={cn(
                  category === c
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {c}
              </span>
            </label>
          ))}
        </div>
      </div>

      {brands.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Brands
          </h3>
          <div className="mt-3 max-h-48 space-y-2.5 overflow-y-auto pr-1">
            {["All", ...brands].map((b) => (
              <label
                key={b}
                className="flex cursor-pointer items-center gap-2.5 text-sm"
              >
                <Checkbox
                  checked={brand === b}
                  onCheckedChange={() => updateQuery({ brand: b })}
                />
                <span
                  className={cn(
                    brand === b
                      ? "font-medium text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {b}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Price range
        </h3>
        <div className="mt-3 space-y-3">
          <input
            type="range"
            min={0}
            max={maxPrice}
            step={10}
            value={maxPriceFilter}
            onChange={(e) =>
              updateQuery({ maxPrice: Number(e.target.value) })
            }
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-primary"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatPrice(0)}</span>
            <span className="font-medium text-foreground">
              Up to {formatPrice(maxPriceFilter)}
            </span>
            <span>{formatPrice(maxPrice)}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Preferences
        </h3>
        <div className="mt-3">
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <Label htmlFor="in-stock" className="cursor-pointer text-sm">
              In stock only
            </Label>
            <button
              id="in-stock"
              role="switch"
              aria-checked={inStock}
              onClick={() => updateQuery({ inStock: !inStock })}
              className={cn(
                "relative h-6 w-11 rounded-full transition-colors",
                inStock ? "bg-primary" : "bg-muted"
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                  inStock ? "translate-x-5" : "translate-x-0.5"
                )}
              />
            </button>
          </label>
        </div>
      </div>
    </aside>
  );
}
