import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { useFavorites } from '../contexts/FavoritesContext'
import { useProducts } from '../hooks/useProducts'

/**
 * Saved items (Temu-style “Liked / Favorites”).
 */
export function Favorites() {
  const { favoriteIds } = useFavorites()
  const { products, loading, error, isFallback } = useProducts(null)

  const favorites = useMemo(() => {
    const list = []
    for (const id of favoriteIds) {
      const p = products.find((x) => String(x.id) === String(id))
      if (p) list.push(p)
    }
    return list
  }, [favoriteIds, products])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 overflow-hidden rounded-xl bg-gradient-to-r from-[#fb7701] via-[#ff8a1a] to-[#e02d1f] p-[1px] shadow-sm">
        <div className="rounded-[11px] bg-white px-5 py-4 dark:bg-[#1b2230]">
          <h1 className="text-2xl font-extrabold text-[#1a1a1a] dark:text-white">
            Your favorites
          </h1>
          <p className="mt-1 text-sm text-[#75757a] dark:text-[#aab2c0]">
            Temu-style saved list — tap the heart on any product to save it here.
          </p>
        </div>
      </div>

      {error && (
        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}

      {loading && !error && (
        <p className="py-16 text-center text-sm text-[#75757a]">Loading…</p>
      )}

      {!loading && favoriteIds.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#fb7701]/40 bg-white py-16 text-center dark:bg-[#1b2230]">
          <p className="text-[#75757a] dark:text-[#aab2c0]">No favorites yet.</p>
          <p className="mt-2 text-sm text-[#fb7701]">
            Open the shop and tap the heart on items you love.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-[#fb7701] px-8 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#e56a00]"
          >
            Find deals
          </Link>
        </div>
      )}

      {!loading && favoriteIds.length > 0 && favorites.length === 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-8 text-center text-sm text-amber-900 dark:border-amber-800/40 dark:bg-amber-950/40 dark:text-amber-100">
          Saved items reference products that are not in the current catalog. Try refreshing or
          browse the shop again.
          <Link to="/shop" className="mt-4 block font-semibold text-[#fb7701] hover:underline">
            Go to shop
          </Link>
        </div>
      )}

      {!loading && favorites.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((p) => (
            <ProductCard key={p.id} product={p} showAddButton={!isFallback} />
          ))}
        </div>
      )}
    </div>
  )
}
