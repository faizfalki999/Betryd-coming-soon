/**
 * Formats a numeric price into Pakistani Rupee (PKR) standard display format.
 * Example: 12500 -> "PKR 12,500"
 */
export function formatPKR(amount: number): string {
  return `PKR ${new Intl.NumberFormat('en-PK', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function calculateDiscount(originalPrice: number, salePrice?: number): number | null {
  if (!salePrice || salePrice >= originalPrice) return null;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}
