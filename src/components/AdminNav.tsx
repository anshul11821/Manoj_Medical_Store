"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, LogOut, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

// Top bar for the admin panel, with theme toggle and a logout button.
export default function AdminNav() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/admin" className="font-bold">
          Admin · <span className="text-primary">Manoj Store</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm">
            <Link href="/">
              <Store className="mr-1 h-4 w-4" /> View store
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/admin/products/new">
              <Plus className="mr-1 h-4 w-4" /> Add product
            </Link>
          </Button>
          <Button variant="outline" size="sm" onClick={logout}>
            <LogOut className="mr-1 h-4 w-4" /> Logout
          </Button>
        </nav>
      </div>
    </header>
  );
}
