/**
 * Format number to Indonesian Rupiah currency
 * @param amount - The amount to format
 * @returns Formatted currency string (e.g., "Rp 1.000.000")
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Calculate total for a single item
 */
export function calculateItemTotal(qty: number, price: number): number {
  return qty * price;
}

/**
 * Calculate grand total from all items
 */
export function calculateGrandTotal(items: { qty: number; price: number }[]): number {
  return items.reduce((total, item) => total + calculateItemTotal(item.qty, item.price), 0);
}
