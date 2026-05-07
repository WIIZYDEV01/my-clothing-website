import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'
import { useAuth } from '../contexts/AuthContext'

/**
 * Reads and updates `profiles` row for the signed-in user (CRUD-style updates on profile fields).
 * Row creation on signup is handled by Supabase trigger; we upsert here if missing.
 */
export function Profile() {
  const { user } = useAuth()
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState(null)
  const [error, setError] = useState(null)
  const [profileExists, setProfileExists] = useState(false)

  useEffect(() => {
    if (!user) {
      queueMicrotask(() => setLoading(false))
      return undefined
    }

    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const { data, error: selErr } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle()

        if (selErr) throw selErr

        if (!data && !cancelled) {
          setProfileExists(false)
          setFullName(user.user_metadata?.full_name ?? '')
          setPhone('')
          setAvatarUrl('')
        } else if (!cancelled) {
          setProfileExists(true)
          setFullName(data.full_name ?? '')
          setPhone(data.phone ?? '')
          setAvatarUrl(data.avatar_url ?? '')
        }
      } catch (e) {
        if (!cancelled) setError(e.message ?? 'Could not load profile.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [user])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!user) return
    setSaving(true)
    setStatus(null)
    setError(null)

    try {
      const { error: upErr } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          full_name: fullName,
          phone: phone || null,
          avatar_url: avatarUrl || null,
          updated_at: new Date().toISOString(),
        })

      if (upErr) throw upErr
      setProfileExists(true)
      setStatus(profileExists ? 'Profile updated.' : 'Profile created.')
    } catch (e) {
      setError(e.message ?? 'Save failed.')
    } finally {
      setSaving(false)
    }
  }

  /** Clears optional fields (update action). */
  async function handleClearOptional() {
    if (!user) return
    setSaving(true)
    setStatus(null)
    setError(null)
    try {
      const { error: upErr } = await supabase
        .from('profiles')
        .update({
          phone: null,
          avatar_url: null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id)

      if (upErr) throw upErr
      setPhone('')
      setAvatarUrl('')
      setStatus('Optional fields cleared.')
    } catch (e) {
      setError(e.message ?? 'Could not clear fields.')
    } finally {
      setSaving(false)
    }
  }

  /** Deletes only the profile row (does not delete auth account). */
  async function handleDeleteProfile() {
    if (!user || !profileExists) return
    const confirmed = window.confirm('Delete your profile data? This cannot be undone.')
    if (!confirmed) return

    setSaving(true)
    setStatus(null)
    setError(null)
    try {
      const { error: delErr } = await supabase.from('profiles').delete().eq('id', user.id)
      if (delErr) throw delErr
      setProfileExists(false)
      setFullName(user.user_metadata?.full_name ?? '')
      setPhone('')
      setAvatarUrl('')
      setStatus('Profile deleted.')
    } catch (e) {
      setError(e.message ?? 'Could not delete profile.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-sm text-[#8c8580]">
        <span
          className="h-8 w-8 animate-spin rounded-full border-2 border-[#1a1a1a]/15 border-t-[#c45c3e]"
          aria-hidden
        />
        <p>Loading profile…</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1a1a]">
          Profile
        </h1>
        <p className="mt-3 text-sm text-[#8c8580]">
          {isSupabaseConfigured
            ? 'Sign in to view and edit your profile.'
            : 'Demo mode: add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to use accounts and cloud cart sync. You can still shop with a local cart.'}
        </p>
        {isSupabaseConfigured ? (
          <Link
            to="/login"
            state={{ from: '/profile' }}
            className="mt-6 inline-flex rounded-full bg-[#1a1a1a] px-6 py-2.5 text-sm font-semibold text-white"
          >
            Sign in
          </Link>
        ) : (
          <Link to="/shop" className="mt-6 inline-block text-sm font-semibold text-[#c45c3e] hover:underline">
            Continue to shop →
          </Link>
        )}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1a1a]">
        Profile
      </h1>
      <p className="mt-1 text-sm text-[#8c8580]">
        Account email comes from authentication and stays read-only here. This page supports
        create, read, update, and delete for your profile record.
      </p>

      <div className="mt-8 rounded-2xl border border-[#1a1a1a]/10 bg-white p-6 shadow-sm">
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between gap-4 border-b border-[#1a1a1a]/10 pb-4">
            <dt className="text-[#8c8580]">Email</dt>
            <dd className="font-medium text-[#1a1a1a]">{user?.email}</dd>
          </div>
          <div className="flex justify-between gap-4 pb-4">
            <dt className="text-[#8c8580]">User ID</dt>
            <dd className="break-all font-mono text-xs text-[#8c8580]">{user?.id}</dd>
          </div>
        </dl>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <p className="rounded-lg bg-[#f7f4ef] px-3 py-2 text-xs text-[#8c8580]">
            Record status: {profileExists ? 'Profile exists (Read/Update/Delete)' : 'No profile yet (Create)'}
          </p>
          <div>
            <label htmlFor="fullName" className="block text-xs font-medium text-[#8c8580]">
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#1a1a1a]/15 px-3 py-2.5 text-[#1a1a1a] outline-none focus:border-[#1a1a1a]/40"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-xs font-medium text-[#8c8580]">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#1a1a1a]/15 px-3 py-2.5 text-[#1a1a1a] outline-none focus:border-[#1a1a1a]/40"
            />
          </div>
          <div>
            <label htmlFor="avatarUrl" className="block text-xs font-medium text-[#8c8580]">
              Avatar image URL
            </label>
            <input
              id="avatarUrl"
              type="url"
              placeholder="https://"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#1a1a1a]/15 px-3 py-2.5 text-[#1a1a1a] outline-none focus:border-[#1a1a1a]/40"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
          )}
          {status && (
            <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{status}</p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#1a1a1a] px-8 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2d2d2d] disabled:opacity-60"
            >
              {saving ? 'Saving…' : profileExists ? 'Update profile' : 'Create profile'}
            </button>
            <button
              type="button"
              onClick={handleClearOptional}
              disabled={saving || !profileExists}
              className="text-sm font-medium text-[#c45c3e] hover:underline disabled:opacity-60"
            >
              Clear phone &amp; avatar
            </button>
            <button
              type="button"
              onClick={handleDeleteProfile}
              disabled={saving || !profileExists}
              className="text-sm font-medium text-red-600 hover:underline disabled:opacity-60"
            >
              Delete profile
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
