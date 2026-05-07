import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductCard } from './ProductCard'

const CATEGORY_TILES = [
  { label: 'Hoodies', query: 'hoodie', color: 'bg-[#fff1e4]' },
  { label: 'Dresses', query: 'dress', color: 'bg-[#e8f7ff]' },
  { label: 'Jackets', query: 'jacket', color: 'bg-[#f0f3ff]' },
  { label: 'Sneakers', query: 'sneaker', color: 'bg-[#eefcef]' },
  { label: 'Kids Fashion', query: 'children', color: 'bg-[#fff6e5]' },
  { label: 'Streetwear', query: 'street', color: 'bg-[#f6efff]' },
]

function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0')
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${hours}:${minutes}:${seconds}`
}

export function MarketplaceSections({ products, isFallback }) {
  const [saleEndsAt, setSaleEndsAt] = useState(null)
  const [now, setNow] = useState(null)

  useEffect(() => {
    let intervalId
    const rafId = requestAnimationFrame(() => {
      const start = Date.now()
      setSaleEndsAt(start + 6 * 60 * 60 * 1000)
      setNow(start)
      intervalId = window.setInterval(() => setNow(Date.now()), 1000)
    })
    return () => {
      cancelAnimationFrame(rafId)
      if (intervalId) window.clearInterval(intervalId)
    }
  }, [])

  const flashSaleProducts = products.slice(0, 4)
  const recommendedProducts = products.slice(4, 12)
  const countdown =
    now != null && saleEndsAt != null ? formatCountdown(saleEndsAt - now) : '— : — : —'

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-black/5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#313133]">Shop by category</h2>
            <Link to="/shop" className="text-sm font-medium text-[#f68b1e] hover:underline">
              See all
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORY_TILES.map((tile) => (
              <Link
                key={tile.label}
                to={`/shop?search=${encodeURIComponent(tile.query)}`}
                className={`rounded-md p-3 text-center text-sm font-semibold text-[#313133] ${tile.color} transition hover:opacity-90`}
              >
                {tile.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white shadow-sm ring-1 ring-black/5">
          <div className="flex items-center justify-between rounded-t-lg bg-[#e61601] px-4 py-3 text-white">
            <h2 className="text-lg font-bold">Flash sale</h2>
            <p className="text-sm font-semibold">Ends in {countdown}</p>
          </div>
          <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
            {flashSaleProducts.map((p) => (
              <ProductCard key={`flash-${p.id}`} product={p} showAddButton={!isFallback} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#f68b1e]">
              Voucher center
            </p>
            <p className="mt-2 text-sm text-[#313133]">Use code LOOM10 for 10% off selected hoodies.</p>
          </div>
          <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#f68b1e]">
              Free delivery
            </p>
            <p className="mt-2 text-sm text-[#313133]">Free shipping on orders above $80 nationwide.</p>
          </div>
          <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#f68b1e]">
              Buyer protection
            </p>
            <p className="mt-2 text-sm text-[#313133]">Easy returns within 7 days on eligible items.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-black/5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#313133]">Recommended for you</h2>
            <Link to="/shop" className="text-sm font-medium text-[#f68b1e] hover:underline">
              More picks
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedProducts.map((p) => (
              <ProductCard key={`rec-${p.id}`} product={p} showAddButton={!isFallback} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
