import { useEffect, useState } from 'react'
import { CtaBanner } from '../components/CtaBanner'
import { Hero } from '../components/Hero'
import { MarketplaceSections } from '../components/MarketplaceSections'
import { PinterestInspiration } from '../components/PinterestInspiration'
import { ProductCarousel } from '../components/ProductCarousel'
import { ProductFadeCarousel } from '../components/ProductFadeCarousel'
import { ProductSlideCarousel } from '../components/ProductSlideCarousel'
import { SeasonSpotlight } from '../components/SeasonSpotlight'
import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'

/**
 * Landing page: editorial hero + marquee carousel of newest items.
 */
export function Home() {
  const { products, loading, error, isFallback } = useProducts(null)
  const featured = products.slice(0, 8)
  const slideFeatured = products.slice(8, 24)
  const fadeFeatured =
    products.length > 24
      ? products.slice(24, Math.min(products.length, 36))
      : products.length > 10
        ? products.slice(-10)
        : products.slice(0, Math.min(8, products.length))
  const [mapQuery, setMapQuery] = useState('London')
  const [locationError, setLocationError] = useState(null)
  const [locating, setLocating] = useState(true)

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      queueMicrotask(() => {
        setLocationError('Geolocation is not supported in this browser.')
        setLocating(false)
      })
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setMapQuery(`${latitude},${longitude}`)
        setLocationError(null)
        setLocating(false)
      },
      () => {
        setLocationError('Location permission denied. Showing default location.')
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }, [])

  return (
    <>
      <Hero />

      <SeasonSpotlight />

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-black/5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#f68b1e]">Top deal</p>
          <h2 className="mt-2 text-xl font-bold text-[#313133]">Up to 40% off hoodies</h2>
          <p className="mt-2 text-sm text-[#75757a]">Limited-time prices on best-selling streetwear.</p>
          <Link
            to="/shop"
            className="mt-4 inline-flex rounded-md bg-[#f68b1e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#e27c14]"
          >
            Shop now
          </Link>
        </div>
        <div className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-black/5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#f68b1e]">Free shipping</p>
          <h2 className="mt-2 text-xl font-bold text-[#313133]">Orders above $80</h2>
          <p className="mt-2 text-sm text-[#75757a]">Fast delivery nationwide on selected items.</p>
          <Link
            to="/shop"
            className="mt-4 inline-flex text-sm font-semibold text-[#f68b1e] hover:underline"
          >
            Shop to unlock — call to action
          </Link>
        </div>
        <div className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-black/5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#f68b1e]">New arrivals</p>
          <h2 className="mt-2 text-xl font-bold text-[#313133]">Fresh looks every week</h2>
          <p className="mt-2 text-sm text-[#75757a]">Explore new fashion picks for men, women and kids.</p>
          <Link
            to="/shop?search=sneaker"
            className="mt-4 inline-flex rounded-md border border-[#f68b1e]/40 px-4 py-2 text-sm font-semibold text-[#313133] transition hover:bg-[#fff8f0]"
          >
            CTA: Latest shoes
          </Link>
        </div>
      </section>

      <CtaBanner />

      {error && (
        <p className="mx-auto max-w-7xl px-4 text-center text-sm text-red-600 sm:px-6">
          {error} — showing demo showcase while backend connection is unavailable. Check{' '}
          <code className="rounded bg-[#1a1a1a]/10 px-1">supabase/schema.sql</code>.
        </p>
      )}
      {isFallback && !error && (
        <p className="mx-auto max-w-7xl px-4 text-center text-sm text-amber-700 sm:px-6">
          Showing demo products while your Supabase `products` table is empty.
        </p>
      )}

      {loading && !error && (
        <p className="py-8 text-center text-sm text-[#8c8580]">Loading featured pieces…</p>
      )}

      {!loading && featured.length > 0 && (
        <ProductCarousel
          products={featured}
          title="Featured this week"
          showAddButton={!isFallback}
        />
      )}

      {!loading && products.length > 8 && slideFeatured.length > 0 && (
        <ProductSlideCarousel
          products={slideFeatured}
          title="Trending picks"
          subtitle="Classic carousel slides — auto-play, arrows, or swipe."
          showAddButton={!isFallback}
        />
      )}

      {!loading && fadeFeatured.length >= 2 && (
        <ProductFadeCarousel
          products={fadeFeatured}
          title="Spotlight carousel"
          subtitle="Fade spotlight — auto-rotates; use Prev / Next or dots."
          showAddButton={!isFallback}
        />
      )}

      <PinterestInspiration />

      {!loading && products.length > 0 && (
        <MarketplaceSections products={products} isFallback={isFallback} />
      )}

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.3em] text-[#c45c3e]">
              Visit us
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#1a1a1a] sm:text-3xl">
              Store location map
            </h2>
          </div>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(mapQuery)}`}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-[#c45c3e] hover:underline"
          >
            Open in Google Maps
          </a>
        </div>

        {locating && (
          <p className="mb-3 text-sm text-[#8c8580]">Getting your current location…</p>
        )}
        {locationError && (
          <p className="mb-3 text-sm text-amber-700">{locationError}</p>
        )}

        <div className="overflow-hidden rounded-2xl border border-[#1a1a1a]/10 bg-white shadow-sm">
          <iframe
            title="Loom and Line store map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full border-0"
          />
        </div>
      </section>
    </>
  )
}
