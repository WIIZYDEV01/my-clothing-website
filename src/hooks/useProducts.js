import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { demoProducts } from '../data/demoProducts'

/**
 * Loads products from Supabase; optional category filter (men | women | children).
 */
export function useProducts(category = null) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isFallback, setIsFallback] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function run() {
      setLoading(true)
      setError(null)
      try {
        let q = supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false })

        if (category) q = q.eq('category', category)

        const { data, error: err } = await q
        if (err) throw err
        if (!cancelled) {
          const rows = data ?? []
          if (rows.length === 0) {
            setProducts(demoProducts)
            setIsFallback(true)
          } else {
            setProducts(rows)
            setIsFallback(false)
          }
        }
      } catch (e) {
        if (!cancelled) {
          setProducts(demoProducts)
          setIsFallback(true)
          setError(e.message ?? 'Could not load products. Check Supabase keys and schema.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [category])

  const filtered =
    category == null ? products : products.filter((p) => p.category === category)

  return { products: filtered, loading, error, isFallback }
}

/**
 * Single product by UUID primary key.
 */
export function useProduct(id) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return undefined

    let cancelled = false

    async function run() {
      setLoading(true)
      setError(null)
      const demo = demoProducts.find((p) => p.id === id)
      if (demo) {
        if (!cancelled) {
          setProduct(demo)
          setLoading(false)
        }
        return
      }

      try {
        const { data, error: err } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .maybeSingle()

        if (err) throw err
        if (!cancelled) setProduct(data)
      } catch (e) {
        if (!cancelled) {
          setError(e.message ?? 'Product not found.')
          setProduct(null)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [id])

  return { product, loading, error }
}
