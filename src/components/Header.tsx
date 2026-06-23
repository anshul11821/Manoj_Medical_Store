import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Pill } from "lucide-react";

// Sticky, blurred storefront header with the store name, theme toggle and admin link.
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Pill className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-bold sm:text-base">
              Manoj Medical &amp; General Store
            </span>
            <span className="text-[11px] text-muted-foreground">
              Medicines • Personal Care • Groceries
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link
            href="/admin"
            className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-foreground"
          >
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
