"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

const SORT_OPTIONS = [
  { value: "newest", label: "Most popular" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

export default function ProductSort() {
  const router = useRouter();
  const params = useSearchParams();
  const sort = params.get("sort") ?? "newest";

  function handleSort(value: string) {
    const sp = new URLSearchParams(params.toString());
    if (value && value !== "newest") sp.set("sort", value);
    else sp.delete("sort");
    router.push(`/?${sp.toString()}#products`, { scroll: false });
  }

  return (
    <select
      value={sort}
      onChange={(e) => handleSort(e.target.value)}
      className={cn(
        "rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground",
        "focus:outline-none focus:ring-2 focus:ring-primary/30"
      )}
    >
      {SORT_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
