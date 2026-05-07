import { useId } from 'react'
import { useFavorites } from '../contexts/FavoritesContext'

/** Classic symmetrical “love” heart path (Material-style), slightly softer than a sharp icon. */
const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'

/**
 * Temu-style floating button with a clear love-heart icon (outline / filled gradient).
 */
export function HeartFavoriteButton({
  productId,
  size = 'md',
  className = '',
}) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(productId)
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gradId = `love-grad-${rawId}`

  const dim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10'
  const iconBox = size === 'sm' ? 18 : size === 'lg' ? 24 : 20

  return (
    <button
      type="button"
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(productId)
      }}
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-white/95 shadow-[0_2px_10px_rgba(0,0,0,0.12)] ring-1 ring-black/10 transition hover:scale-105 active:scale-95 dark:bg-[#252b38]/95 dark:ring-white/15 ${dim} ${className}`}
    >
      <svg
        width={iconBox}
        height={iconBox}
        viewBox="0 0 24 24"
        aria-hidden
        className={active ? '' : 'text-[#555] dark:text-[#d8dce8]'}
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff8fb8" />
            <stop offset="0.45" stopColor="#ff5c8d" />
            <stop offset="1" stopColor="#e02d1f" />
          </linearGradient>
        </defs>
        <path
          d={HEART_PATH}
          fill={active ? `url(#${gradId})` : 'none'}
          stroke={active ? 'none' : 'currentColor'}
          strokeWidth={active ? 0 : 1.85}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    </button>
  )
}
