import { Link } from 'react-router-dom'

/**
 * Call-to-action strip: tells visitors the next step (shop, explore a category).
 */
export function CtaBanner() {
  return (
    <section className="border-y border-[#1a1a1a]/10 bg-[#1a1a1a] py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#f68b1e]">
            Call to action
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight sm:text-3xl">
            Your next click should be obvious
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            A <strong className="font-semibold text-white">call to action (CTA)</strong> is a clear
            prompt—like “Shop now”—that tells people what to do next. Use the primary button for
            your main goal; the second button supports browsing a hot category.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-nowrap">
          <Link
            to="/shop"
            className="inline-flex items-center justify-center rounded-full bg-[#f68b1e] px-7 py-3.5 text-center text-sm font-bold text-white shadow-lg transition hover:bg-[#e27c14]"
          >
            Shop now — main CTA
          </Link>
          <Link
            to="/shop?search=sneaker"
            className="inline-flex items-center justify-center rounded-full border-2 border-white/40 bg-white/5 px-7 py-3.5 text-center text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
          >
            Men’s sneakers — secondary CTA
          </Link>
        </div>
      </div>
    </section>
  )
}
