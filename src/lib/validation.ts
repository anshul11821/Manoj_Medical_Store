// Shared product input validation used by the API routes.
// Returns a normalized object ready for Prisma, or a list of friendly errors.

export type ProductInput = {
  name: string;
  category: string;
  brand?: string | null;
  description?: string | null;
  price: number;
  mrp?: number | null;
  stockQuantity: number;
  unit?: string | null;
  imageUrl?: string | null;
  prescriptionRequired: boolean;
  expiryDate?: Date | null;
};

export const CATEGORIES = [
  "Medicine",
  "Personal Care",
  "Grocery",
  "Baby Care",
  "Household",
  "Other",
];

type RawBody = Record<string, unknown>;

export function validateProduct(
  body: RawBody
): { ok: true; data: ProductInput } | { ok: false; errors: string[] } {
  const errors: string[] = [];

  const name = String(body.name ?? "").trim();
  if (!name) errors.push("Product name is required.");

  const category = String(body.category ?? "").trim();
  if (!category) errors.push("Category is required.");

  // price — required, must be a positive number
  const price = Number(body.price);
  if (body.price === "" || body.price === undefined || Number.isNaN(price)) {
    errors.push("Price is required and must be a number.");
  } else if (price < 0) {
    errors.push("Price cannot be negative.");
  }

  // mrp — optional, but if present must be >= price
  let mrp: number | null = null;
  if (body.mrp !== undefined && body.mrp !== null && body.mrp !== "") {
    mrp = Number(body.mrp);
    if (Number.isNaN(mrp)) errors.push("MRP must be a number.");
    else if (mrp < 0) errors.push("MRP cannot be negative.");
    else if (!Number.isNaN(price) && mrp < price)
      errors.push("MRP should be greater than or equal to the selling price.");
  }

  // stockQuantity — optional, defaults to 0
  let stockQuantity = 0;
  if (
    body.stockQuantity !== undefined &&
    body.stockQuantity !== null &&
    body.stockQuantity !== ""
  ) {
    stockQuantity = Number(body.stockQuantity);
    if (Number.isNaN(stockQuantity) || !Number.isInteger(stockQuantity))
      errors.push("Stock quantity must be a whole number.");
    else if (stockQuantity < 0)
      errors.push("Stock quantity cannot be negative.");
  }

  // expiryDate — optional
  let expiryDate: Date | null = null;
  if (body.expiryDate) {
    const d = new Date(String(body.expiryDate));
    if (Number.isNaN(d.getTime())) errors.push("Expiry date is invalid.");
    else expiryDate = d;
  }

  if (errors.length > 0) return { ok: false, errors };

  const str = (v: unknown) => {
    const s = String(v ?? "").trim();
    return s === "" ? null : s;
  };

  return {
    ok: true,
    data: {
      name,
      category,
      brand: str(body.brand),
      description: str(body.description),
      price,
      mrp,
      stockQuantity,
      unit: str(body.unit),
      imageUrl: str(body.imageUrl),
      prescriptionRequired: Boolean(body.prescriptionRequired),
      expiryDate,
    },
  };
}
