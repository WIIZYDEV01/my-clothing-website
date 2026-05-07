/**
 * Available clothing sizes shown on cards & detail (catalog rows can override with `sizes` array).
 */
export function sizesForProduct(product) {
  if (!product) return ['S', 'M', 'L', 'XL']
  if (Array.isArray(product.sizes) && product.sizes.length > 0) {
    return product.sizes.map(String)
  }
  switch (product.category) {
    case 'children':
      return ['2–3Y', '4–5Y', '6–7Y', '8–9Y', '10–12Y']
    case 'women':
      return ['XS', 'S', 'M', 'L', 'XL']
    case 'men':
    default:
      return ['S', 'M', 'L', 'XL', 'XXL']
  }
}
