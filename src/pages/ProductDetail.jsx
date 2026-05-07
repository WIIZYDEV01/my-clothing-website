import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { HeartFavoriteButton } from '../components/HeartFavoriteButton'
import { useCart } from '../contexts/CartContext'
import { useProduct } from '../hooks/useProducts'
import { sizesForProduct } from '../lib/productSizes'

/**
 * Price bar, sizes, add-to-cart — remounted per product id so default size resets without effects.
 */
function ProductPurchasePanel({ product, sizes, addToCart }) {
  const [selectedSize, setSelectedSize] = useState(() => sizes[0] ?? 'M')

  const price = Number(product.price)
  const ref = price * 1.15
  const off = Math.round((1 - price / ref) * 100)

  return (
    <>
      <div className="relative overflow-hidden rounded-2xl border border-[#eee] bg-[#f8f8f8] shadow-sm dark:border-white/10 dark:bg-[#12151c]">
        <img
          src={product.image_url}
          alt={product.name}
          className="aspect-[3/4] w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded bg-[#e02d1f] px-2 py-1 text-xs font-bold text-white shadow">
          -{off}% deal
        </span>
        <div className="absolute right-3 top-3">
          <HeartFavoriteButton productId={product.id} size="lg" />
        </div>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#fb7701]">{product.category}</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#1a1a1a] dark:text-white sm:text-4xl">
          {product.name}
        </h1>

        <div className="mt-6 flex flex-wrap items-end gap-3 rounded-xl border border-[#fb7701]/25 bg-gradient-to-br from-[#fff8f0] to-white p-4 dark:border-[#fb7701]/30 dark:from-[#2a2318]/50 dark:to-[#1b2230]">
          <span className="text-3xl font-black text-[#fb7701]">${price.toFixed(2)}</span>
          <span className="text-base text-[#999] line-through dark:text-[#778]">${ref.toFixed(2)}</span>
          <span className="rounded-full bg-[#e02d1f] px-2.5 py-0.5 text-xs font-bold text-white">
            Save {off}%
          </span>
        </div>

        <div className="mt-6">
          <p className="text-xs font-bold uppercase tracking-wide text-[#666] dark:text-[#aab2c0]">Size</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSelectedSize(s)}
                className={`min-w-[3rem] rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
                  selectedSize === s
                    ? 'border-[#fb7701] bg-[#fff8f0] text-[#fb7701] dark:bg-[#fb7701]/15 dark:text-[#ffb866]'
                    : 'border-[#ebebeb] bg-white text-[#333] hover:border-[#fb7701]/50 dark:border-white/15 dark:bg-[#1b2230] dark:text-[#e8eaef]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-base leading-relaxed text-[#555] dark:text-[#aab2c0]">{product.description}</p>

        <button
          type="button"
          onClick={() => addToCart(product.id, 1, selectedSize)}
          className="mt-8 w-full rounded-full bg-[#fb7701] py-3.5 text-sm font-bold text-white shadow-[0_4px_14px_rgba(251,119,1,0.45)] transition hover:bg-[#e56a00] active:scale-[0.99] sm:max-w-sm"
        >
          Add to cart · size {selectedSize}
        </button>
      </div>
    </>
  )
}

/**
 * Full product page — Temu-style price bar, love-heart favorites, size picker.
 */
export function ProductDetail() {
  const { id } = useParams()
  const { product, loading, error } = useProduct(id)
  const { addToCart } = useCart()

  const sizes = useMemo(() => {
    if (!product) return ['M']
    return sizesForProduct(product)
  }, [product])

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center text-sm text-[#8c8580] sm:px-6">
        Loading…
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
        <p className="text-red-600">{error ?? 'Product not found.'}</p>
        <Link to="/shop" className="mt-4 inline-block text-sm font-medium text-[#fb7701]">
          ← Back to shop
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/shop"
        className="text-sm font-medium text-[#fb7701] transition hover:text-[#e56a00]"
      >
        ← Shop
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductPurchasePanel key={product.id} product={product} sizes={sizes} addToCart={addToCart} />
      </div>
    </div>
  )
}
