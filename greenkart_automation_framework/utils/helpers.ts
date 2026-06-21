/** Parse a price string like "Rs. 30", "30.00", "$30" → number */
export function parsePrice(text: string): number {
  const cleaned = text.replace(/[^0-9.]/g, '');
  return parseFloat(cleaned) || 0;
}

/** Apply 10% promo discount and round to 2 decimal places */
export function applyPromoDiscount(amount: number, discountPct = 10): number {
  return parseFloat((amount * (1 - discountPct / 100)).toFixed(2));
}

/** Calculate expected item total: unit price × quantity */
export function itemTotal(unitPrice: number, qty: number): number {
  return unitPrice * qty;
}

/** Calculate expected sub total from a product list */
export function subTotal(items: Array<{ price: number; qty: number }>): number {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

/** Returns true if two floats are within tolerance (default 0.01) */
export function isCloseTo(actual: number, expected: number, tolerance = 0.01): boolean {
  return Math.abs(actual - expected) <= tolerance;
}
