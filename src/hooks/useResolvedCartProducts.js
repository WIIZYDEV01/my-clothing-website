import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { demoProducts } from '../data/demoProducts'

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function isUuid(id) {
  return typeof id === 'string' && UUID_RE.test(id)
}

function demoProductById(id) {
  return demoProducts.find((p) => p.id === id)
}

/**
 * Resolves cart line `product_id` values to product rows (demo IDs + Supabase UUIDs).
 */
export function useResolvedCartProducts(lines) {
  const [productsById, setProductsById] = useState({})
  const [loadErr, setLoadErr] = useState(null)

  useEffect(() => {
    const ids = lines.map((l) => l.product_id)
    if (ids.length === 0) {
      queueMicrotask(() => setProductsById({}))
      return undefined
    }

    let cancelled = false

    async function run() {
      setLoadErr(null)
      const uuidIds = ids.filter(isUuid)
      const map = {}

      for (const id of ids) {
        const demo = demoProductById(id)
        if (demo) map[id] = demo
      }

      if (uuidIds.length > 0) {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .in('id', uuidIds)

        if (error) {
          if (!cancelled) setLoadErr(error.message)
        } else {
          for (const p of data ?? []) map[p.id] = p
        }
      }

      if (!cancelled) setProductsById(map)
    }

    run()
    return () => {
      cancelled = true
    }
  }, [lines])

  return { productsById, loadErr, demoProductById }
}
