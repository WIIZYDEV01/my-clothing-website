import { useCallback, useEffect, useRef, useState } from 'react'
import { ProductCard } from './ProductCard'

/**
 * Horizontal sliding carousel (scroll-snap + gentle auto-advance). Distinct from the infinite marquee row.
 */
export function ProductSlideCarousel({
  products,
  title = 'Trending now',
  subtitle = 'Slides automatically — swipe or use arrows.',
  showAddButton = true,
}) {
  const sectionRef = useRef(null)
  const scrollerRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [autoPaused, setAutoPaused] = useState(false)

  /**
   * Scroll only the horizontal strip. Uses getBoundingClientRect — child.offsetLeft is often wrong
   * when the scroll container is not the flex child’s offsetParent, which broke Prev / Next.
   */
  const scrollToIndex = useCallback((i) => {
    const el = scrollerRef.current
    if (!el || !products?.length) return
    const slides = el.querySelectorAll('[data-slide-card]')
    const target = slides[i]
    if (!target) return
    const pad = Number.parseFloat(window.getComputedStyle(el).paddingLeft) || 0
    const left =
      target.getBoundingClientRect().left -
      el.getBoundingClientRect().left +
      el.scrollLeft -
      pad
    el.scrollTo({
      left: Math.max(0, Math.round(left)),
      behavior: 'smooth',
    })
    setIndex(i)
  }, [products?.length])

  useEffect(() => {
    if (!products?.length) return undefined
    const el = scrollerRef.current
    if (!el) return undefined

    const onScroll = () => {
      const cards = el.querySelectorAll('[data-slide-card]')
      const pad = Number.parseFloat(window.getComputedStyle(el).paddingLeft) || 0
      const innerLeft = el.getBoundingClientRect().left + pad
      let best = 0
      let bestDist = Infinity
      cards.forEach((card, i) => {
        const dist = Math.abs(card.getBoundingClientRect().left - innerLeft)
        if (dist < bestDist) {
          bestDist = dist
          best = i
        }
      })
      setIndex(best)
    }

    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [products])

  useEffect(() => {
    const root = sectionRef.current
    if (!root || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        setAutoPaused(!(entry?.isIntersecting ?? false))
      },
      { threshold: 0.08, rootMargin: '0px 0px -10% 0px' }
    )
    io.observe(root)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!products?.length || autoPaused) return undefined
    const tick = window.setInterval(() => {
      const el = scrollerRef.current
      if (!el) return
      const max = products.length - 1
      const next = index >= max ? 0 : index + 1
      scrollToIndex(next)
    }, 2400)
    return () => window.clearInterval(tick)
  }, [products?.length, index, scrollToIndex, autoPaused])

  if (!products?.length) return null

  const prev = () =>
    scrollToIndex(index <= 0 ? products.length - 1 : index - 1)
  const next = () =>
    scrollToIndex(index >= products.length - 1 ? 0 : index + 1)

  return (
    <section
      ref={sectionRef}
      className="border-y border-[#1a1a1a]/10 bg-gradient-to-b from-white to-[#f7f4ef]/80 py-12"
    >
      <div className="mb-6 flex flex-col gap-4 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#1a1a1a] sm:text-3xl">
            {title}
          </h2>
          <p className="mt-1 text-sm text-[#8c8580]">{subtitle}</p>
        </div>
        <div className="relative z-20 flex gap-2">
          <button
            type="button"
            onClick={prev}
            className="rounded-full border border-[#1a1a1a]/15 bg-white px-4 py-2 text-sm font-semibold text-[#1a1a1a] shadow-sm transition hover:bg-[#f7f7f7]"
            aria-label="Previous slide"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={next}
            className="rounded-full border border-[#1a1a1a]/15 bg-white px-4 py-2 text-sm font-semibold text-[#1a1a1a] shadow-sm transition hover:bg-[#f7f7f7]"
            aria-label="Next slide"
          >
            Next →
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-white to-transparent sm:w-20" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-white to-transparent sm:w-20" />

        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto scroll-smooth px-4 pb-2 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-6 sm:px-6 lg:px-8 [&::-webkit-scrollbar]:hidden"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {products.map((p) => (
            <div
              key={p.id}
              data-slide-card
              className="w-[min(300px,82vw)] shrink-0 snap-start sm:w-[300px]"
            >
              <ProductCard product={p} showAddButton={showAddButton} />
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-1.5 px-4">
          {products.map((p, i) => (
            <button
              key={`dot-${p.id}`}
              type="button"
              onClick={() => scrollToIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-8 bg-[#f68b1e]' : 'w-2 bg-[#1a1a1a]/20 hover:bg-[#1a1a1a]/35'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
