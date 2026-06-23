import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";
import { validateProduct } from "@/lib/validation";

// GET /api/products — list products, with optional ?search= and ?category= filters.
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search")?.trim();
  const category = searchParams.get("category")?.trim();

  const products = await prisma.product.findMany({
    where: {
      AND: [
        search ? { name: { contains: search } } : {},
        category && category !== "All" ? { category } : {},
      ],
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(products);
}

// POST /api/products — create a product (admin only).
export async function POST(req: Request) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const result = validateProduct(body);
  if (!result.ok) {
    return NextResponse.json({ errors: result.errors }, { status: 400 });
  }

  const product = await prisma.product.create({ data: result.data });
  return NextResponse.json(product, { status: 201 });
}
