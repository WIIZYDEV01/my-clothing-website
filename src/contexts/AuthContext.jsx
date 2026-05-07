import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'

const AUTH_INIT_MS = 10_000

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Auth init timed out')), ms)
    ),
  ])
}

const AuthContext = createContext(null)

/**
 * Holds Supabase session + user; listens for auth changes app-wide.
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function initSession() {
      if (!isSupabaseConfigured) {
        if (!cancelled) {
          setSession(null)
          setUser(null)
          setLoading(false)
        }
        return
      }
      try {
        const { data } = await withTimeout(supabase.auth.getSession(), AUTH_INIT_MS)
        const s = data?.session ?? null
        if (!cancelled) {
          setSession(s)
          setUser(s?.user ?? null)
          setLoading(false)
        }
      } catch (e) {
        console.warn('[AuthContext]', e?.message ?? e)
        if (!cancelled) {
          setSession(null)
          setUser(null)
          setLoading(false)
        }
      }
    }

    initSession()

    if (!isSupabaseConfigured) {
      return () => {
        cancelled = true
      }
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s)
      setUser(s?.user ?? null)
      setLoading(false)
    })

    return () => {
      cancelled = true
      subscription.unsubscribe()
    }
  }, [])

  const signUp = useCallback(async (email, password, fullName) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName ?? '' },
      },
    })
    return { data, error }
  }, [])

  const signIn = useCallback(async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  }, [])

  const signInWithGoogle = useCallback(async (redirectPath = '/profile') => {
    const redirectTo = `${window.location.origin}${redirectPath}`
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo },
    })
    return { data, error }
  }, [])

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut()
    return { error }
  }, [])

  const value = useMemo(
    () => ({
      session,
      user,
      loading,
      signUp,
      signIn,
      signInWithGoogle,
      signOut,
    }),
    [session, user, loading, signUp, signIn, signInWithGoogle, signOut]
  )

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
