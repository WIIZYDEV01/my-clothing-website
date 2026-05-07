import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { HeartFavoriteButton } from './HeartFavoriteButton'
import { ProductSizeChips } from './ProductSizeChips'
import { sizesForProduct } from '../lib/productSizes'

/**
 * Product grid card — Temu-inspired: deal tag, heart favorite, orange price, compact layout.
 */
export function ProductCard({ product, showAddButton = true }) {
  const { addToCart } = useCart()
  const fallbackImage =
    'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80&fit=crop'
  const price = Number(product.price)
  const oldPrice = price * 1.15
  const discount = Math.round((1 - price / oldPrice) * 100)
  const rating = 4.2 + ((String(product.id).length % 7) * 0.1)
  const sold = 50 + String(product.id).length * 17
  const defaultSize = sizesForProduct(product)[0] ?? 'M'

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#ebebeb] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(251,119,1,0.15)] dark:border-white/10 dark:bg-[#1b2230]">
      <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f5f5] dark:bg-[#12151c]">
        <span className="absolute left-2 top-2 z-[15] rounded-sm bg-[#e02d1f] px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none text-white shadow-sm">
          -{discount}%
        </span>
        <HeartFavoriteButton productId={product.id} className="absolute right-2 top-2 z-[15]" />

        <Link
          to={`/shop/${product.id}`}
          className="relative z-0 block h-full w-full"
        >
          <img
            src={product.image_url}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src = fallbackImage
            }}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.05]"
            loading="lazy"
          />
        </Link>

        <p className="pointer-events-none absolute bottom-2 left-2 z-[12] rounded bg-black/55 px-1.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-[2px]">
          Free shipping
        </p>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <Link to={`/shop/${product.id}`}>
          <h3 className="line-clamp-2 min-h-[2.5rem] text-[13px] font-medium leading-snug text-[#1a1a1a] transition group-hover:text-[#fb7701] dark:text-[#e8eaef]">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex flex-wrap items-baseline gap-1">
          <span className="text-lg font-black text-[#fb7701]">${price.toFixed(2)}</span>
          <span className="text-xs text-[#999] line-through dark:text-[#778]">
            ${oldPrice.toFixed(2)}
          </span>
        </div>

        <p className="mt-1 text-[11px] text-[#888] dark:text-[#9aa3b2]">
          <span className="text-[#fb7701]">★</span> {rating.toFixed(1)} · {sold}+ sold
        </p>

        <ProductSizeChips product={product} />

        <p className="mt-2 line-clamp-2 flex-1 text-[12px] leading-relaxed text-[#666] dark:text-[#9aa3b2]">
          {product.description}
        </p>

        <div className="mt-3 flex items-center gap-2">
          {showAddButton ? (
            <>
              <button
                type="button"
                onClick={() => addToCart(product.id, 1, defaultSize)}
                className="flex-1 rounded-full bg-[#fb7701] py-2 text-center text-[13px] font-bold text-white shadow-sm transition hover:bg-[#e56a00] active:scale-[0.98]"
              >
                Add to cart
              </button>
              <Link
                to={`/shop/${product.id}`}
                className="rounded-full border border-[#e5e5e5] px-3 py-2 text-[12px] font-semibold text-[#333] transition hover:bg-[#fafafa] dark:border-white/15 dark:text-[#e8eaef] dark:hover:bg-white/5"
              >
                View
              </Link>
            </>
          ) : (
            <Link
              to="/shop"
              className="w-full rounded-full border border-[#ebebeb] py-2 text-center text-[13px] font-semibold text-[#333] dark:border-white/15 dark:text-[#e8eaef]"
            >
              Browse shop
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
