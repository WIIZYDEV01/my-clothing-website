import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { isSupabaseConfigured } from '../lib/supabaseClient'

/**
 * Combined sign-up and sign-in forms; redirects after success.
 */
export function Login() {
  const { signIn, signInWithGoogle, signUp, user, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/profile'

  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [msg, setMsg] = useState(null)
  const [err, setErr] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!loading && user) {
      navigate(from, { replace: true })
    }
  }, [user, loading, from, navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    setErr(null)
    setMsg(null)
    setBusy(true)

    try {
      if (mode === 'signup') {
        const { error } = await signUp(email, password, fullName)
        if (error) throw error
        setMsg('Check your email to confirm your account (if email confirmation is enabled).')
      } else {
        const { error } = await signIn(email, password)
        if (error) throw error
        navigate(from, { replace: true })
      }
    } catch (error) {
      setErr(error.message ?? 'Something went wrong.')
    } finally {
      setBusy(false)
    }
  }

  async function handleGoogleSignIn() {
    setErr(null)
    setMsg(null)
    setBusy(true)
    try {
      const { error } = await signInWithGoogle(from)
      if (error) throw error
    } catch (error) {
      setErr(error.message ?? 'Google sign-in failed.')
      setBusy(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-sm text-[#8c8580]">
        <span
          className="h-8 w-8 animate-spin rounded-full border-2 border-[#1a1a1a]/15 border-t-[#c45c3e]"
          aria-hidden
        />
        <p>Loading…</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      {!isSupabaseConfigured && (
        <p className="mb-6 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 text-center text-sm text-amber-950">
          Auth is disabled until you add Supabase keys to{' '}
          <code className="rounded bg-white/80 px-1 py-0.5 text-xs">.env.local</code>.
          Browse the store without signing in.
        </p>
      )}
      <div className="rounded-2xl border border-[#1a1a1a]/10 bg-white p-8 shadow-sm">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#1a1a1a]">
          {mode === 'signin' ? 'Welcome back' : 'Create an account'}
        </h1>
        <p className="mt-2 text-sm text-[#8c8580]">
          {mode === 'signin'
            ? 'Sign in to sync your cart and profile.'
            : 'Join to save your profile and cart across devices.'}
        </p>

        <div className="mt-6 flex rounded-full bg-[#f7f4ef] p-1">
          <button
            type="button"
            className={`flex-1 rounded-full py-2 text-sm font-medium transition ${
              mode === 'signin' ? 'bg-white shadow-sm' : 'text-[#8c8580]'
            }`}
            onClick={() => {
              setMode('signin')
              setErr(null)
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={`flex-1 rounded-full py-2 text-sm font-medium transition ${
              mode === 'signup' ? 'bg-white shadow-sm' : 'text-[#8c8580]'
            }`}
            onClick={() => {
              setMode('signup')
              setErr(null)
            }}
          >
            Sign up
          </button>
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={busy}
          className="mt-4 w-full rounded-full border border-[#1a1a1a]/20 bg-white py-3 text-sm font-semibold text-[#1a1a1a] transition hover:border-[#1a1a1a]/40 disabled:opacity-60"
        >
          Continue with Google
        </button>

        <div className="mt-4 flex items-center gap-3">
          <span className="h-px flex-1 bg-[#1a1a1a]/10" />
          <span className="text-xs uppercase tracking-wider text-[#8c8580]">or</span>
          <span className="h-px flex-1 bg-[#1a1a1a]/10" />
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <div>
              <label htmlFor="fullName" className="block text-xs font-medium text-[#8c8580]">
                Full name
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#1a1a1a]/15 bg-white px-3 py-2.5 text-[#1a1a1a] outline-none ring-0 focus:border-[#1a1a1a]/40"
              />
            </div>
          )}
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-[#8c8580]">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#1a1a1a]/15 bg-white px-3 py-2.5 text-[#1a1a1a] outline-none focus:border-[#1a1a1a]/40"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-xs font-medium text-[#8c8580]">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#1a1a1a]/15 bg-white px-3 py-2.5 text-[#1a1a1a] outline-none focus:border-[#1a1a1a]/40"
            />
          </div>

          {err && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>
          )}
          {msg && (
            <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{msg}</p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-[#1a1a1a] py-3 text-sm font-semibold text-white transition hover:bg-[#2d2d2d] disabled:opacity-60"
          >
            {busy ? 'Please wait…' : mode === 'signin' ? 'Login' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#8c8580]">
          <Link to="/" className="font-medium text-[#c45c3e] hover:underline">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  )
}
