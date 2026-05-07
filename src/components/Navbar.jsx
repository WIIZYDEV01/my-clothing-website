import { useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import { useFavorites } from '../contexts/FavoritesContext'
import { LoomMartMascot } from './LoomMartMascot'

function readInitialDarkMode() {
  const savedTheme = localStorage.getItem('theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return savedTheme ? savedTheme === 'dark' : prefersDark
}

const linkClass =
  'rounded-md px-3 py-2 text-sm font-medium text-white/95 transition hover:bg-white/15'
const activeClass = 'bg-white/25 text-white'

/**
 * Primary navigation: responsive with mobile drawer toggle.
 */
export function Navbar() {
  const { user, signOut } = useAuth()
  const { cartCount } = useCart()
  const { favoriteCount } = useFavorites()
  const navigate = useNavigate()
  const [isDarkMode, setIsDarkMode] = useState(readInitialDarkMode)
  const [searchText, setSearchText] = useState('')
  const headerVideoRef = useRef(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  useEffect(() => {
    const v = headerVideoRef.current
    if (!v) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      if (mq.matches) {
        v.pause()
      } else {
        void v.play().catch(() => {})
      }
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const handleThemeToggle = () => {
    const nextIsDark = !isDarkMode
    setIsDarkMode(nextIsDark)
    localStorage.setItem('theme', nextIsDark ? 'dark' : 'light')
  }

  const handleSearch = () => {
    const query = searchText.trim()
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : '/shop')
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    handleSearch()
  }

  return (
    <header className="sticky top-0 z-50 overflow-hidden border-b border-black/15 shadow-md">
      {/* Background video: Pexels HD loop (also at /videos/navbar-loop.mp4). Multiple <source> for offline + CDN fallback. */}
      <video
        ref={headerVideoRef}
        className="pointer-events-none absolute inset-0 h-full min-h-[140px] w-full object-cover brightness-[1.08] contrast-[1.05] md:min-h-0"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      >
        <source src="/videos/navbar-loop.mp4" type="video/mp4" />
        <source
          src="https://videos.pexels.com/video-files/853936/853936-hd_1920_1080_25fps.mp4"
          type="video/mp4"
        />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f68b1e]/58 via-[#f06812]/52 to-[#d96510]/58" />
      <div className="pointer-events-none absolute inset-0 bg-[#1a1a1a]/14" />

      <div className="relative z-10 mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-end gap-1">
          <LoomMartMascot />
          <NavLink
            to="/"
            className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
          >
            LoomMart
          </NavLink>
        </div>

        <form onSubmit={handleSearchSubmit} className="hidden flex-1 items-center gap-2 md:flex">
          <input
            type="search"
            placeholder="Search products, brands and categories"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="h-11 w-full rounded-md border border-black/10 bg-white px-4 text-sm text-[#2b2b2b] outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-11 items-center rounded-md bg-[#313133] px-5 text-sm font-semibold text-white transition hover:bg-black"
          >
            Search
          </button>
        </form>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ''}`
            }
          >
            Shop
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ''} relative`
            }
          >
            Saved
            {favoriteCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e02d1f] px-1 text-[10px] font-bold text-white">
                {favoriteCount > 99 ? '99+' : favoriteCount}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ''}`
            }
          >
            Profile
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ''} relative`
            }
          >
            Cart
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c45c3e] px-1 text-[10px] font-bold text-white">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </NavLink>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={handleThemeToggle}
            className="rounded-md border border-black/10 bg-white px-3 py-2 text-sm font-medium text-[#1a1a1a] shadow-sm transition hover:bg-[#f7f7f7]"
            aria-label="Toggle theme"
          >
            {isDarkMode ? 'Light' : 'Dark'}
          </button>
          {user ? (
            <button
              type="button"
              onClick={() => signOut()}
              className="rounded-md border border-black/10 bg-white px-4 py-2 text-sm font-medium text-[#1a1a1a] shadow-sm transition hover:bg-[#f7f7f7]"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              className="rounded-md bg-[#313133] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-black"
            >
              Login
            </NavLink>
          )}
        </div>
      </div>

      {/* Mobile bottom bar for thumb reach */}
      <div className="relative z-10 flex border-t border-white/15 px-1 py-2 md:hidden">
        <div className="flex flex-1 justify-around text-center">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `min-w-0 flex-1 rounded-lg py-2 text-xs font-semibold drop-shadow-sm ${
                isActive ? 'text-white' : 'text-white/75'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `min-w-0 flex-1 rounded-lg py-2 text-[10px] font-semibold drop-shadow-sm sm:text-xs ${
                isActive ? 'text-white' : 'text-white/75'
              }`
            }
          >
            Shop
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `relative min-w-0 flex-1 rounded-lg py-2 text-[10px] font-semibold drop-shadow-sm sm:text-xs ${
                isActive ? 'text-white' : 'text-white/75'
              }`
            }
          >
            Saved
            {favoriteCount > 0 && (
              <span className="absolute right-0 top-0 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#e02d1f] px-0.5 text-[8px] font-bold text-white">
                {favoriteCount > 9 ? '9+' : favoriteCount}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative min-w-0 flex-1 rounded-lg py-2 text-xs font-semibold drop-shadow-sm ${
                isActive ? 'text-white' : 'text-white/75'
              }`
            }
          >
            Cart
            {cartCount > 0 && (
              <span className="absolute right-1 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c45c3e] px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `min-w-0 flex-1 rounded-lg py-2 text-xs font-semibold drop-shadow-sm ${
                isActive ? 'text-white' : 'text-white/75'
              }`
            }
          >
            Profile
          </NavLink>
        </div>
      </div>
    </header>
  )
}
