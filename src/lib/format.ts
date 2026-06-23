// Small formatting helpers shared across the UI.

/** Format a number as Indian Rupees, e.g. 18 -> "₹18". */
export function formatPrice(value: number): string {
  return `₹${value.toLocaleString("en-IN")}`;
}

/** Percentage discount of price vs mrp, or null if there's no discount. */
export function discountPercent(price: number, mrp?: number | null): number | null {
  if (!mrp || mrp <= price) return null;
  return Math.round(((mrp - price) / mrp) * 100);
}
