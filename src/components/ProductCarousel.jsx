import { ProductCard } from './ProductCard'

/**
 * Duplicated row + CSS marquee for smooth infinite carousel of featured products.
 */
export function ProductCarousel({
  products,
  title = 'Featured',
  showAddButton = true,
}) {
  if (!products?.length) return null

  const loop = [...products, ...products]

  return (
    <section className="border-y border-[#1a1a1a]/10 bg-white py-12">
      <div className="mb-6 px-4 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#1a1a1a] sm:text-3xl">
          {title}
        </h2>
        <p className="mt-1 text-sm text-[#8c8580]">
          Swipe-inspired loop — hover to pause.
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-[#f7f4ef] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-[#f7f4ef] to-transparent" />

        <div className="flex w-max animate-marquee gap-4 pr-4">
          {loop.map((p, i) => (
            <div
              key={`${p.id}-${i}`}
              className="w-[min(280px,78vw)] shrink-0 sm:w-[300px]"
            >
              <ProductCard product={p} showAddButton={showAddButton} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
