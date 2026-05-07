import { Link } from 'react-router-dom'

const SPOTLIGHT_IMG =
  'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1400&q=85&fit=crop'

/**
 * Magazine-style highlight band — breaks up the page with editorial typography.
 */
export function SeasonSpotlight() {
  return (
    <section className="border-y border-[#1a1a1a]/10 bg-white">
      <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-2">
        <div className="relative min-h-[280px] overflow-hidden lg:min-h-[420px]">
          <img
            src={SPOTLIGHT_IMG}
            alt="Curated rails of clothing in a bright boutique"
            className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/25 to-transparent lg:from-black/35" />
        </div>

        <div className="flex flex-col justify-center gap-6 bg-gradient-to-br from-[#1a1a1a] via-[#25231f] to-[#2f2a23] px-8 py-12 text-[#f7f4ef] sm:px-12 lg:py-16">
          <p className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.4em] text-[#f68b1e]/90">
            Spring edit
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Warm neutrals, clean lines, one statement layer.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#f7f4ef]/75">
            This drop is styled like the fashion boards you save on Pinterest — soft light, tactile
            fabrics, and pieces that mix for class presentations or weekend fits.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/shop?search=layer"
              className="rounded-full bg-[#f68b1e] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#e27c14]"
            >
              Primary CTA — Shop the edit
            </Link>
            <Link
              to="/shop?search=women"
              className="rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Secondary — Womenswear
            </Link>
            <Link
              to="/shop?search=sneaker"
              className="rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Secondary — Men’s sneakers
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
