import { Link } from 'react-router-dom'

/**
 * Curated editorial pins (Unsplash — Pinterest-style masonry). Links into shop search.
 */
const PINS = [
  {
    title: 'Pinterest-worthy kicks',
    tag: 'Guy + sneakers',
    image:
      'https://images.pexels.com/photos/5157738/pexels-photo-5157738.jpeg?auto=compress&cs=tinysrgb&w=900',
    search: 'sneaker',
    span: 'tall',
  },
  {
    title: 'Urban walk cycle',
    tag: 'Men’s street',
    image:
      'https://images.pexels.com/photos/907526/pexels-photo-907526.jpeg?auto=compress&cs=tinysrgb&w=900',
    search: 'street',
    span: 'mid',
  },
  {
    title: 'Quiet luxury layers',
    tag: 'Minimal coat',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&q=85&fit=crop',
    search: 'coat',
    span: 'tall',
  },
  {
    title: 'Street studio',
    tag: 'Bold set',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=85&fit=crop',
    search: 'street',
    span: 'short',
  },
  {
    title: 'Soft tailoring',
    tag: 'Womenswear',
    image:
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=85&fit=crop',
    search: 'dress',
    span: 'mid',
  },
  {
    title: 'Evening light',
    tag: 'Statement dress',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&q=85&fit=crop',
    search: 'dress',
    span: 'tall',
  },
  {
    title: 'Fresh white trainers',
    tag: 'Shoe close-up',
    image:
      'https://images.pexels.com/photos/6748354/pexels-photo-6748354.jpeg?auto=compress&cs=tinysrgb&w=900',
    search: 'sneaker',
    span: 'short',
  },
  {
    title: 'City stride',
    tag: 'Men’s editorial',
    image:
      'https://images.pexels.com/photos/839011/pexels-photo-839011.jpeg?auto=compress&cs=tinysrgb&w=900',
    search: 'men',
    span: 'mid',
  },
  {
    title: 'Weekend denim',
    tag: 'Easy fit',
    image:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&q=85&fit=crop',
    search: 'denim',
    span: 'short',
  },
  {
    title: 'Kids palette',
    tag: 'Play-ready',
    image:
      'https://images.unsplash.com/photo-1519457433-132ae490ab61?w=900&q=85&fit=crop',
    search: 'children',
    span: 'mid',
  },
]

const spanClass = {
  tall: 'aspect-[3/5] sm:aspect-[2/3]',
  mid: 'aspect-[3/4]',
  short: 'aspect-square sm:aspect-[5/4]',
}

export function PinterestInspiration() {
  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(196, 92, 62, 0.12), transparent 45%),
            radial-gradient(circle at 80% 10%, rgba(246, 139, 30, 0.1), transparent 40%)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.35em] text-[#c45c3e]">
              Mood board
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1a1a] sm:text-4xl">
              Looks we love right now
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#8c8580]">
              Editorial picks in a Pinterest-style grid — tap any tile to shop similar pieces.
              Imagery sourced from free photo communities (similar vibe to Pinterest fashion boards).
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex w-fit items-center rounded-full border border-[#1a1a1a]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#1a1a1a] shadow-sm transition hover:border-[#c45c3e]/40 hover:text-[#c45c3e]"
          >
            Open full catalog
          </Link>
        </div>

        <div className="columns-2 gap-4 md:columns-3 lg:gap-5 [&>*]:mb-4 lg:[&>*]:mb-5">
          {PINS.map((pin) => (
            <Link
              key={pin.title}
              to={`/shop?search=${encodeURIComponent(pin.search)}`}
              className="group relative block break-inside-avoid overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/[0.06] transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-[#c45c3e]/25"
            >
              <div className={`relative w-full overflow-hidden ${spanClass[pin.span]}`}>
                <img
                  src={pin.image}
                  alt={pin.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/75 via-[#1a1a1a]/15 to-transparent opacity-90 transition group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                    {pin.tag}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold leading-tight tracking-tight">
                    {pin.title}
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#f68b1e]">
                    Tap = shop — CTA
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
