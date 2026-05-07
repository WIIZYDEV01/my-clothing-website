import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { useResolvedCartProducts } from '../hooks/useResolvedCartProducts'

/**
 * Checkout — redirects to Stripe Checkout (hosted) for card payment, then `/checkout/success`.
 */
export function Checkout() {
  const navigate = useNavigate()
  const { lines, loading } = useCart()
  const { productsById, loadErr, demoProductById } = useResolvedCartProducts(lines)
  const [busy, setBusy] = useState(false)
  const [payError, setPayError] = useState(null)

  const subtotal = lines.reduce((sum, l) => {
    const p = productsById[l.product_id] ?? demoProductById(l.product_id)
    if (!p) return sum
    return sum + Number(p.price) * l.quantity
  }, 0)

  async function handlePlaceOrder() {
    setPayError(null)
    setBusy(true)
    try {
      const origin = window.location.origin

      const items = lines
        .map((line) => {
          const p = productsById[line.product_id] ?? demoProductById(line.product_id)
          const unit_amount = Math.round(Number(p?.price ?? 0) * 100)
          const baseName = (p?.name ?? 'Product').trim() || 'Product'
          const size = line.size != null && line.size !== '' ? String(line.size) : ''
          const name = size ? `${baseName} · Size ${size}` : baseName
          return {
            name,
            quantity: line.quantity,
            unit_amount,
          }
        })
        .filter((row) => row.unit_amount >= 50)

      if (items.length === 0) {
        throw new Error(
          'Cart total is too low for Stripe (minimum $0.50 per item) or products are still loading.'
        )
      }

      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${origin}/checkout`,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(typeof data.error === 'string' ? data.error : `Server error (${res.status})`)
      }
      if (!data.url || typeof data.url !== 'string') {
        throw new Error('No checkout URL returned from the server.')
      }

      window.location.assign(data.url)
    } catch (e) {
      setPayError(e instanceof Error ? e.message : 'Checkout could not start.')
      setBusy(false)
    }
  }

  if (!loading && lines.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[#1a1a1a]">
          Checkout
        </h1>
        <p className="mt-2 text-sm text-[#8c8580]">Your cart is empty.</p>
        <Link
          to="/cart"
          className="mt-6 inline-block text-sm font-semibold text-[#c45c3e] hover:underline"
        >
          ← Back to cart
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/cart" className="text-sm font-medium text-[#c45c3e] hover:underline">
        ← Back to cart
      </Link>
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1a1a]">
        Checkout
      </h1>
      <p className="mt-1 text-sm text-[#8c8580]">
        Review your order, then continue to Stripe to pay securely with your card.
      </p>

      {loading && (
        <p className="mt-6 text-sm text-[#8c8580]" aria-live="polite">
          Syncing cart…
        </p>
      )}

      {loadErr && (
        <p className="mt-4 text-sm text-red-600">{loadErr}</p>
      )}

      {payError && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-200">
          {payError}
        </p>
      )}

      <ul className="mt-8 divide-y divide-[#1a1a1a]/10 rounded-2xl border border-[#1a1a1a]/10 bg-white dark:divide-white/10 dark:border-white/15 dark:bg-[#1b2230]">
        {lines.map((line) => {
          const p =
            productsById[line.product_id] ?? demoProductById(line.product_id)
          const lineSize =
            line.size != null && line.size !== '' ? line.size : null
          const rowKey = `${line.product_id}-${lineSize ?? 'default'}`
          return (
            <li key={rowKey} className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
              <div>
                <p className="font-medium text-[#1a1a1a] dark:text-white">{p?.name ?? 'Product'}</p>
                <p className="text-sm text-[#8c8580]">
                  Qty {line.quantity}
                  {lineSize ? (
                    <span className="ml-2 rounded-full bg-[#fff8f0] px-2 py-0.5 text-xs font-bold text-[#fb7701] ring-1 ring-[#fb7701]/25 dark:bg-[#fb7701]/15 dark:text-[#ffb866]">
                      Size {lineSize}
                    </span>
                  ) : null}
                </p>
              </div>
              <p className="font-semibold text-[#1a1a1a] dark:text-white">
                $
                {p
                  ? (Number(p.price) * line.quantity).toFixed(2)
                  : '—'}
              </p>
            </li>
          )
        })}
      </ul>

      <div className="mt-8 rounded-2xl bg-[#1a1a1a] p-6 text-white dark:bg-[#0d1320]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-white/70">Total</p>
            <p className="font-[family-name:var(--font-display)] text-2xl font-semibold">
              ${subtotal.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-white/50">
              Taxes and shipping are shown on Stripe Checkout if you add them there later.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <button
              type="button"
              disabled={busy || lines.length === 0 || loading}
              onClick={handlePlaceOrder}
              className="w-full rounded-full bg-white px-8 py-3 text-sm font-semibold text-[#1a1a1a] transition hover:bg-[#f7f4ef] disabled:opacity-50 sm:w-auto"
            >
              {busy ? 'Redirecting to Stripe…' : 'Place order now'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="text-center text-sm font-medium text-white/70 underline-offset-4 hover:text-white hover:underline"
            >
              Keep browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
