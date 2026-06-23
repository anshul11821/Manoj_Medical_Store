"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { CATEGORIES } from "@/lib/validation";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// Client-side search box + category filter. Updates the URL query string,
// which the server-rendered home page reads to filter products.
export default function SearchFilter() {
  const router = useRouter();
  const params = useSearchParams();

  const [search, setSearch] = useState(params.get("search") ?? "");
  const category = params.get("category") ?? "All";

  // Debounce the search input so we don't push a new URL on every keystroke.
  useEffect(() => {
    const timer = setTimeout(() => {
      updateQuery({ search });
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  function updateQuery(next: { search?: string; category?: string }) {
    const sp = new URLSearchParams(params.toString());
    const s = next.search ?? search;
    const c = next.category ?? category;

    if (s) sp.set("search", s);
    else sp.delete("search");

    if (c && c !== "All") sp.set("category", c);
    else sp.delete("category");

    router.push(`/?${sp.toString()}#products`, { scroll: false });
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative w-full sm:max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products by name..."
          className="pl-9"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => updateQuery({ category: c })}
            className={cn(
              "rounded-full px-3 py-1 text-sm font-medium transition",
              category === c
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground ring-1 ring-border hover:bg-accent hover:text-foreground"
            )}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
