import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

/**
 * Shown after Stripe Checkout `success_url`; clears the cart once and confirms payment.
 */
export function CheckoutSuccess() {
  const [params] = useSearchParams()
  const { clearCart } = useCart()
  const sessionId = params.get('session_id')

  useEffect(() => {
    clearCart()
  }, [clearCart])

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
      <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/90 px-8 py-12 shadow-sm dark:border-emerald-800/60 dark:bg-emerald-950/30">
        <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#1a1a1a] dark:text-white">
          Payment successful
        </p>
        <p className="mt-3 text-sm text-[#8c8580]">
          Thank you — your payment was processed by Stripe. Your cart has been cleared.
        </p>
        {sessionId && (
          <p className="mt-4 break-all font-mono text-[11px] text-[#8c8580]">
            Reference: {sessionId}
          </p>
        )}
        <Link
          to="/shop"
          className="mt-8 inline-flex rounded-full bg-[#1a1a1a] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#2d2d2d] dark:bg-white dark:text-[#1a1a1a] dark:hover:bg-[#eee]"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  )
}
