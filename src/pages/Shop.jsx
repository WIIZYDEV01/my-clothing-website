import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'

const TABS = [
  { id: null, label: 'All' },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'children', label: 'Children' },
]

/**
 * Product catalog with category filters (client-side list from full fetch).
 */
export function Shop() {
  const [tab, setTab] = useState(null)
  const [viewMode, setViewMode] = useState('grid')
  const [searchParams] = useSearchParams()
  const { products, loading, error, isFallback } = useProducts(null)
  const searchQuery = (searchParams.get('search') ?? '').trim().toLowerCase()

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesTab = tab ? p.category === tab : true
      const matchesSearch = searchQuery
        ? `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(searchQuery)
        : true
      return matchesTab && matchesSearch
    })
  }, [products, tab, searchQuery])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-4 overflow-hidden rounded-xl bg-gradient-to-r from-[#fb7701] via-[#ff9f1a] to-[#e02d1f] p-4 text-white shadow-md sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/90">
              Deal zone — Temu-style
            </p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Shop big, pay small</h1>
            <p className="mt-1 text-sm text-white/90">
              Flash prices, hearts to save favorites, orange add-to-cart buttons.
            </p>
          </div>
          <span className="rounded-lg bg-white/20 px-3 py-2 text-xs font-bold backdrop-blur-sm">
            ⚡ Low prices daily
          </span>
        </div>
      </div>

      <div className="mb-6 rounded-xl border border-[#eee] bg-white px-5 py-4 shadow-sm dark:border-white/10 dark:bg-[#1b2230]">
        <div>
          <h2 className="text-lg font-bold text-[#1a1a1a] dark:text-white">All products</h2>
          <p className="mt-1 text-sm text-[#75757a] dark:text-[#aab2c0]">
            Filter by category — tap a heart on any card to save it to <strong>Saved</strong>.
          </p>
          {searchQuery && (
            <p className="mt-2 text-sm font-semibold text-[#fb7701]">
              Search: &quot;{searchParams.get('search')}&quot;
            </p>
          )}
        </div>
      </div>

      <div
        className="mb-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Product categories"
      >
        {TABS.map((t) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition ${
              tab === t.id
                ? 'bg-[#fb7701] text-white shadow-[0_4px_12px_rgba(251,119,1,0.35)]'
                : 'bg-white text-[#333] ring-1 ring-[#ebebeb] hover:bg-[#fff8f0] dark:bg-[#1b2230] dark:text-[#e8eaef] dark:ring-white/10'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-[#666] dark:text-[#aab2c0]">View:</span>
        <button
          type="button"
          onClick={() => setViewMode('grid')}
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${
            viewMode === 'grid'
              ? 'bg-[#1a1a1a] text-white dark:bg-[#fb7701]'
              : 'bg-white text-[#333] ring-1 ring-[#ebebeb] dark:bg-[#1b2230] dark:text-[#e8eaef]'
          }`}
        >
          Grid
        </button>
        <button
          type="button"
          onClick={() => setViewMode('grouped')}
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${
            viewMode === 'grouped'
              ? 'bg-[#1a1a1a] text-white dark:bg-[#fb7701]'
              : 'bg-white text-[#333] ring-1 ring-[#ebebeb] dark:bg-[#1b2230] dark:text-[#e8eaef]'
          }`}
        >
          Grouped
        </button>
      </div>

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}
      {isFallback && (
        <p className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Supabase products are empty/unavailable, so demo products are shown.
        </p>
      )}

      {loading && !error && (
        <p className="py-16 text-center text-sm text-[#75757a]">Loading products…</p>
      )}

      {!loading && !error && filtered.length === 0 && (
        <p className="py-16 text-center text-sm text-[#75757a]">
          No products found for this filter/search.
        </p>
      )}

      {!loading && filtered.length > 0 && viewMode === 'grid' && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} showAddButton={!isFallback} />
          ))}
        </div>
      )}
      {!loading && filtered.length > 0 && viewMode === 'grouped' && (
        <div className="space-y-10">
          {['men', 'women', 'children']
            .filter((category) => (tab ? tab === category : true))
            .map((category) => {
              const rows = filtered.filter((p) => p.category === category)
              if (rows.length === 0) return null
              return (
                <section key={category}>
                  <h2 className="mb-4 font-[family-name:var(--font-display)] text-2xl font-semibold capitalize text-[#1a1a1a]">
                    {category}
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {rows.map((p) => (
                      <ProductCard key={p.id} product={p} showAddButton={!isFallback} />
                    ))}
                  </div>
                </section>
              )
            })}
        </div>
      )}
    </div>
  )
}
