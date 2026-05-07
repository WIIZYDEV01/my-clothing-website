import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'

const REMOTE_CART_MS = 12_000

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Cart sync timed out')), ms)
    ),
  ])
}
import { playCartBell } from '../lib/playCartBell'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

/** localStorage key for guest cart rows { product_id, quantity, size? } */
const GUEST_CART_KEY = 'cloth_cart_guest'

function normalizeLine(row) {
  if (!row || typeof row.product_id === 'undefined') return null
  return {
    product_id: row.product_id,
    quantity: Math.max(1, Number(row.quantity) || 1),
    size: row.size != null && row.size !== '' ? String(row.size) : '',
  }
}

function readGuestCart() {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.map(normalizeLine).filter(Boolean)
  } catch {
    return []
  }
}

function writeGuestCart(rows) {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(rows))
}

function lineKey(line) {
  return `${line.product_id}::${line.size ?? ''}`
}

/** Merge guest + remote summing quantities per product_id + size */
function mergeLines(a, b) {
  const map = new Map()
  for (const row of [...a, ...b]) {
    const line = normalizeLine(row)
    if (!line) continue
    const k = lineKey(line)
    const prev = map.get(k)
    map.set(k, {
      product_id: line.product_id,
      size: line.size,
      quantity: (prev?.quantity ?? 0) + line.quantity,
    })
  }
  return [...map.values()]
}

/** Collapse lines for Supabase (single row per product_id, quantities summed). */
function aggregateForRemote(lines) {
  const map = new Map()
  for (const row of lines) {
    const line = normalizeLine(row)
    if (!line) continue
    const id = line.product_id
    map.set(id, (map.get(id) ?? 0) + line.quantity)
  }
  return [...map.entries()].map(([product_id, quantity]) => ({
    product_id,
    quantity,
  }))
}

/**
 * Shopping cart: guests use localStorage; signed-in users sync with Supabase `cart_items`.
 * Optional `size` is kept for guests / UI; Supabase persists summed qty per product only.
 */
export function CartProvider({ children }) {
  const { user } = useAuth()
  const [lines, setLines] = useState([])
  const [loading, setLoading] = useState(false)

  const persistRemote = useCallback(
    async (nextLines) => {
      if (!user || !isSupabaseConfigured) return
      await supabase.from('cart_items').delete().eq('user_id', user.id)
      if (nextLines.length === 0) return
      const inserts = aggregateForRemote(nextLines).map((l) => ({
        user_id: user.id,
        product_id: l.product_id,
        quantity: l.quantity,
      }))
      const { error } = await supabase.from('cart_items').insert(inserts)
      if (error) throw error
    },
    [user]
  )

  /** Load cart whenever auth identity changes */
  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      try {
        if (user) {
          const guest = readGuestCart()

          if (!isSupabaseConfigured) {
            if (!cancelled) setLines(guest.length ? guest : [])
            return
          }

          try {
            const { data: rows, error } = await withTimeout(
              supabase
                .from('cart_items')
                .select('product_id, quantity')
                .eq('user_id', user.id),
              REMOTE_CART_MS
            )

            if (error) throw error

            const remote = rows ?? []
            const merged = mergeLines(
              remote.map((r) => ({
                product_id: r.product_id,
                quantity: r.quantity,
                size: '',
              })),
              guest
            )

            await supabase.from('cart_items').delete().eq('user_id', user.id)
            if (merged.length > 0) {
              const inserts = aggregateForRemote(merged).map((m) => ({
                user_id: user.id,
                product_id: m.product_id,
                quantity: m.quantity,
              }))
              const { error: upErr } = await supabase
                .from('cart_items')
                .insert(inserts)
              if (upErr) throw upErr
            }
            writeGuestCart([])
            if (!cancelled) setLines(merged)
          } catch (syncErr) {
            console.warn('[CartContext] remote cart unavailable — using device cart.', syncErr)
            writeGuestCart([])
            if (!cancelled) setLines(guest.length ? guest : [])
          }
        } else if (!cancelled) {
          setLines(readGuestCart())
        }
      } catch (e) {
        console.error('[CartContext] load cart', e)
        if (!cancelled) setLines(user ? [] : readGuestCart())
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [user?.id]) // eslint-disable-line react-hooks/exhaustive-deps -- reload cart only when user id changes

  const updateLines = useCallback(
    (updater) => {
      setLines((prev) => {
        const next =
          typeof updater === 'function' ? updater(prev) : updater
        const normalized = next.map(normalizeLine).filter(Boolean)
        if (!user) {
          writeGuestCart(normalized)
        } else {
          persistRemote(normalized).catch((e) => console.error('[CartContext]', e))
        }
        return normalized
      })
    },
    [user, persistRemote]
  )

  const addToCart = useCallback(
    (productId, qty = 1, size = '') => {
      playCartBell()
      const sz = size != null ? String(size) : ''
      updateLines((prev) => {
        const idx = prev.findIndex(
          (l) =>
            String(l.product_id) === String(productId) &&
            String(l.size ?? '') === sz
        )
        if (idx === -1)
          return [...prev, { product_id: productId, quantity: qty, size: sz }]
        const copy = [...prev]
        copy[idx] = {
          ...copy[idx],
          quantity: copy[idx].quantity + qty,
        }
        return copy
      })
    },
    [updateLines]
  )

  const removeFromCart = useCallback(
    (productId, size = '') => {
      const sz = size != null ? String(size) : ''
      updateLines((prev) =>
        prev.filter(
          (l) =>
            !(
              String(l.product_id) === String(productId) &&
              String(l.size ?? '') === sz
            )
        )
      )
    },
    [updateLines]
  )

  const setQuantity = useCallback(
    (productId, quantity, size = '') => {
      const sz = size != null ? String(size) : ''
      if (quantity < 1) {
        updateLines((prev) =>
          prev.filter(
            (l) =>
              !(
                String(l.product_id) === String(productId) &&
                String(l.size ?? '') === sz
              )
          )
        )
        return
      }
      updateLines((prev) =>
        prev.map((l) =>
          String(l.product_id) === String(productId) &&
          String(l.size ?? '') === sz
            ? { ...l, quantity }
            : l
        )
      )
    },
    [updateLines]
  )

  const clearCart = useCallback(() => {
    updateLines([])
  }, [updateLines])

  const cartCount = useMemo(
    () => lines.reduce((n, l) => n + l.quantity, 0),
    [lines]
  )

  const value = useMemo(
    () => ({
      lines,
      loading,
      cartCount,
      addToCart,
      removeFromCart,
      setQuantity,
      clearCart,
    }),
    [lines, loading, cartCount, addToCart, removeFromCart, setQuantity, clearCart]
  )

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
