import { sizesForProduct } from '../lib/productSizes'

/** Compact size labels for cards (non-interactive). */
export function ProductSizeChips({ product, dense = false }) {
  const sizes = sizesForProduct(product)
  return (
    <div className={`flex flex-wrap items-center gap-1 ${dense ? '' : 'mt-2'}`}>
      <span className="mr-0.5 text-[10px] font-bold uppercase tracking-wide text-[#888] dark:text-[#8899aa]">
        Sizes
      </span>
      {sizes.map((s) => (
        <span
          key={s}
          className="rounded-md border border-[#ebebeb] bg-[#fafafa] px-1.5 py-0.5 text-[10px] font-semibold text-[#444] dark:border-white/12 dark:bg-white/5 dark:text-[#dde3ee]"
        >
          {s}
        </span>
      ))}
    </div>
  )
}
