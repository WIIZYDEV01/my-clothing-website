import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { isSupabaseConfigured } from '../lib/supabaseClient'

/**
 * Redirects anonymous users to /login with `state.from` preserved.
 * When Supabase env is missing, allows the app to run in local demo mode without sign-in.
 */
export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (!isSupabaseConfigured) {
    return children
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-4">
        <span
          className="h-9 w-9 animate-spin rounded-full border-2 border-[#1a1a1a]/20 border-t-[#c45c3e]"
          aria-hidden
        />
        <p className="text-sm font-medium text-[#1a1a1a]">Loading your session…</p>
        <p className="max-w-sm text-center text-xs text-[#8c8580]">
          If this takes too long, check your connection or Supabase project status.
        </p>
      </div>
    )
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    )
  }

  return children
}
