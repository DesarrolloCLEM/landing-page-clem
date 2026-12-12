/** Lowest non-null price of a list of packages, or null when none has a price. */
export function lowestPrice(packages: readonly { price: number | null }[]) {
  const prices = packages.flatMap((pkg) => (pkg.price === null ? [] : [pkg.price]));
  return prices.length > 0 ? Math.min(...prices) : null;
}
