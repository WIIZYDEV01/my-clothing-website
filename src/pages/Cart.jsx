import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { useResolvedCartProducts } from '../hooks/useResolvedCartProducts'

const CART_IMG_FALLBACK =
  'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&q=80&fit=crop'

/**
 * Cart lines with live product joins; guests and signed-in users share line state (see CartContext).
 */
export function Cart() {
  const { lines, loading, removeFromCart, setQuantity } = useCart()
  const { productsById, loadErr, demoProductById } = useResolvedCartProducts(lines)

  const subtotal = lines.reduce((sum, l) => {
    const p = productsById[l.product_id] ?? demoProductById(l.product_id)
    if (!p) return sum
    return sum + Number(p.price) * l.quantity
  }, 0)

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1a1a]">
        Cart
      </h1>
      <p className="mt-1 text-sm text-[#8c8580]">
        Adjust quantities or remove items — totals update instantly.
      </p>

      {loading && (
        <p className="mt-10 text-sm text-[#8c8580]" aria-live="polite">
          Syncing cart…
        </p>
      )}

      {!loading && lines.length === 0 && (
        <div className="mt-12 rounded-2xl border border-dashed border-[#1a1a1a]/20 bg-white p-10 text-center">
          <p className="text-[#8c8580]">Your cart is empty.</p>
          <Link
            to="/shop"
            className="mt-4 inline-block rounded-full bg-[#1a1a1a] px-6 py-2.5 text-sm font-semibold text-white"
          >
            Continue shopping
          </Link>
        </div>
      )}

      {loadErr && (
        <p className="mt-6 text-sm text-red-600">{loadErr}</p>
      )}

      {lines.length > 0 && (
        <ul className="mt-8 divide-y divide-[#1a1a1a]/10 rounded-2xl border border-[#1a1a1a]/10 bg-white">
          {lines.map((line) => {
            const p =
              productsById[line.product_id] ?? demoProductById(line.product_id)
            const imgSrc = p?.image_url?.trim() || CART_IMG_FALLBACK
            const lineSize = line.size != null && line.size !== '' ? line.size : null
            const rowKey = `${line.product_id}-${lineSize ?? 'default'}`
            return (
              <li key={rowKey} className="flex gap-4 p-4 sm:p-6">
                <img
                  src={imgSrc}
                  alt={p?.name ?? 'Product'}
                  className="h-24 w-20 shrink-0 rounded-lg bg-[#f5f5f5] object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = CART_IMG_FALLBACK
                  }}
                />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-[#1a1a1a]">
                    {p?.name ?? 'Loading…'}
                  </p>
                  <p className="text-sm text-[#8c8580]">
                    ${p ? Number(p.price).toFixed(2) : '—'} each
                    {lineSize && (
                      <span className="ml-2 rounded-full bg-[#fff8f0] px-2 py-0.5 text-xs font-bold text-[#fb7701] ring-1 ring-[#fb7701]/25 dark:bg-[#fb7701]/15 dark:text-[#ffb866]">
                        Size {lineSize}
                      </span>
                    )}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <label className="flex items-center gap-2 text-sm text-[#8c8580]">
                      Qty
                      <input
                        type="number"
                        min={1}
                        max={99}
                        value={line.quantity}
                        onChange={(e) =>
                          setQuantity(
                            line.product_id,
                            Number.parseInt(e.target.value, 10) || 1,
                            line.size ?? ''
                          )
                        }
                        className="w-16 rounded-md border border-[#1a1a1a]/20 px-2 py-1 text-[#1a1a1a]"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        removeFromCart(line.product_id, line.size ?? '')
                      }
                      className="text-sm font-medium text-[#c45c3e] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {lines.length > 0 && (
        <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-[#1a1a1a] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-white/70">Subtotal</p>
            <p className="font-[family-name:var(--font-display)] text-2xl font-semibold">
              ${subtotal.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-white/50">
              Shipping and taxes calculated at checkout (demo).
            </p>
          </div>
          <Link
            to="/checkout"
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-center text-sm font-semibold text-[#1a1a1a] transition hover:bg-[#f7f4ef]"
          >
            Place order now
          </Link>
        </div>
      )}
    </div>
  )
}
