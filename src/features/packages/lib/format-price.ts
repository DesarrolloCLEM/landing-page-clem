const formatter = new Intl.NumberFormat("es-CO", { useGrouping: "always" });

export const PRICE_ON_REQUEST = "Precio a consultar";

/** Price in Colombian pesos: 1000000 -> "$1.000.000"; null -> "Precio a consultar". */
export function formatPrice(price: number | null) {
  if (price === null) return PRICE_ON_REQUEST;
  // Intl may put a no-break space after the currency symbol, so the symbol is added by hand.
  return `$${formatter.format(price)}`;
}
