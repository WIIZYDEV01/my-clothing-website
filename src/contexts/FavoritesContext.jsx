import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

const STORAGE_KEY = 'loommart_favorites'

function readStoredIds() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed)
      ? parsed.filter((id) => typeof id === 'string' || typeof id === 'number').map(String)
      : []
  } catch {
    return []
  }
}

function writeStoredIds(ids) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    /* ignore quota */
  }
}

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(readStoredIds)

  const toggleFavorite = useCallback((productId) => {
    const id = String(productId)
    setFavoriteIds((prev) => {
      const has = prev.includes(id)
      const next = has ? prev.filter((x) => x !== id) : [...prev, id]
      writeStoredIds(next)
      return next
    })
  }, [])

  const isFavorite = useCallback(
    (productId) => favoriteIds.includes(String(productId)),
    [favoriteIds]
  )

  const favoriteCount = favoriteIds.length

  const value = useMemo(
    () => ({
      favoriteIds,
      favoriteCount,
      toggleFavorite,
      isFavorite,
    }),
    [favoriteIds, favoriteCount, toggleFavorite, isFavorite]
  )

  return (
    <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
