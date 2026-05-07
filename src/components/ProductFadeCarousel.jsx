import { useEffect, useRef, useState } from 'react'
import { ProductCard } from './ProductCard'

/**
 * Third carousel style: stacked spotlight with fade / scale crossfade (not marquee, not horizontal scroll).
 */
export function ProductFadeCarousel({
  products,
  title = 'Spotlight picks',
  subtitle = 'Fade carousel — one hero card at a time with soft crossfade.',
  showAddButton = true,
}) {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)
  const [autoPaused, setAutoPaused] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  const len = products?.length ?? 0

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const root = sectionRef.current
    if (!root || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(
      ([e]) => setAutoPaused(!(e?.isIntersecting ?? false)),
      { threshold: 0.12 }
    )
    io.observe(root)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!len || autoPaused || reduceMotion) return undefined
    const t = window.setInterval(() => {
      setActive((a) => (a + 1) % len)
    }, 2800)
    return () => window.clearInterval(t)
  }, [len, autoPaused, reduceMotion])

  if (!products?.length) return null

  const visibleIndex = len ? Math.min(active, len - 1) : 0

  const durClass = reduceMotion ? 'duration-0' : 'duration-300'

  return (
    <section
      ref={sectionRef}
      className="border-y border-[#1a1a1a]/10 bg-gradient-to-b from-[#f7f4ef] via-white to-[#f7f4ef] py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#1a1a1a] sm:text-3xl">
              {title}
            </h2>
            <p className="mt-1 text-sm text-[#8c8580]">{subtitle}</p>
          </div>
          <div className="relative z-20 flex gap-2">
            <button
              type="button"
              onClick={() => {
                if (!len) return
                setActive((a) => (a - 1 + len) % len)
              }}
              className="rounded-full border border-[#1a1a1a]/15 bg-white px-4 py-2 text-sm font-semibold text-[#1a1a1a] shadow-sm transition hover:bg-[#f7f7f7]"
              aria-label="Previous spotlight"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => {
                if (!len) return
                setActive((a) => (a + 1) % len)
              }}
              className="rounded-full border border-[#1a1a1a]/15 bg-white px-4 py-2 text-sm font-semibold text-[#1a1a1a] shadow-sm transition hover:bg-[#f7f7f7]"
              aria-label="Next spotlight"
            >
              Next →
            </button>
          </div>
        </div>

        <div className="relative isolate mx-auto grid min-h-[min(520px,75vh)] grid-cols-1 grid-rows-1 place-items-center px-2 sm:min-h-[480px]">
          {products.map((p, i) => (
            <div
              key={p.id}
              aria-hidden={i !== visibleIndex}
              className={`col-start-1 row-start-1 w-full max-w-[340px] transition-[opacity,transform] ease-out ${durClass} ${
                i === visibleIndex
                  ? 'z-10 opacity-100 scale-100'
                  : 'pointer-events-none z-0 opacity-0 scale-[0.96]'
              }`}
            >
              <ProductCard product={p} showAddButton={showAddButton} />
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {products.map((p, i) => (
            <button
              key={`fade-dot-${p.id}`}
              type="button"
              onClick={() => setActive(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === visibleIndex ? 'w-10 bg-[#f68b1e]' : 'w-2.5 bg-[#1a1a1a]/20 hover:bg-[#1a1a1a]/35'
              }`}
              aria-label={`Spotlight ${i + 1} of ${len}`}
              aria-current={i === visibleIndex ? 'true' : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
