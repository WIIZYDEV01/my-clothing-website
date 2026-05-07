import { Link } from 'react-router-dom'

/**
 * Split hero with male street / sneaker editorial + womenswear (Pinterest-style picks, Pexels).
 * Includes clear CTAs: primary = shop all, secondary = category deep links.
 */
const IMG_MALE_SNEAKERS =
  'https://images.pexels.com/photos/5157738/pexels-photo-5157738.jpeg?auto=compress&cs=tinysrgb&w=1400'
const IMG_MALE_STREET =
  'https://images.pexels.com/photos/907526/pexels-photo-907526.jpeg?auto=compress&cs=tinysrgb&w=1400'
const IMG_FEMALE =
  'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1400'

const ctaPrimary =
  'inline-flex items-center justify-center rounded-full bg-[#f68b1e] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#e27c14]'
const ctaGhost =
  'inline-flex items-center justify-center rounded-full border-2 border-white/80 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1a1a1a] via-[#25231f] to-[#2f2a23] text-[#f7f4ef]">
      <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-2 lg:gap-px lg:bg-white/10">
        {/* Men’s Pinterest-style street + sneakers */}
        <div className="relative aspect-[4/5] max-h-[85vh] overflow-hidden lg:aspect-auto lg:max-h-none lg:min-h-[520px]">
          <img
            src={IMG_MALE_SNEAKERS}
            alt="Man in streetwear with sneakers — Pinterest-style mood"
            className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.02]"
            loading="eager"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101522]/85 via-[#101522]/35 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#101522]/25 lg:to-[#101522]/65" />
          <div className="absolute bottom-0 left-0 right-0 z-[1] space-y-4 p-6 sm:p-8">
            <p className="max-w-md font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight sm:text-3xl">
              Latest men’s kicks — save-worthy fits.
            </p>
            <p className="max-w-sm text-sm text-white/80">
              CTAs below invite shoppers to take the next step (browse sneakers or all menswear).
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop?search=sneaker" className={ctaPrimary}>
                Shop sneakers
              </Link>
              <Link to="/shop?search=men" className={ctaGhost}>
                Shop all men’s
              </Link>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/5] max-h-[85vh] overflow-hidden lg:aspect-auto lg:max-h-none lg:min-h-[520px]">
          <img
            src={IMG_FEMALE}
            alt="Female model in flowing editorial fashion"
            className="h-full w-full object-cover object-top transition duration-700 hover:scale-[1.02]"
            loading="eager"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#22160f]/85 via-[#22160f]/35 to-transparent lg:bg-gradient-to-l lg:from-[#22160f]/55 lg:via-transparent lg:to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 z-[1] flex flex-col items-end space-y-4 p-6 text-right sm:p-8">
            <p className="max-w-xs font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight sm:text-3xl">
            Womenswear — effortless polish.
          </p>
            <div className="flex flex-wrap justify-end gap-3">
              <Link to="/shop?search=dress" className={ctaPrimary}>
                Shop dresses
              </Link>
              <Link to="/shop?search=women" className={ctaGhost}>
                Shop women’s
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Tall desktop strip: extra Pinterest-style guy + sneakers + central CTAs */}
      <div className="relative hidden border-t border-white/10 lg:block">
        <div className="relative mx-auto grid max-h-[220px] grid-cols-[1fr_minmax(280px,420px)_1fr] overflow-hidden">
          <div className="relative min-h-[180px]">
            <img
              src={IMG_MALE_STREET}
              alt="Man walking — urban sneakers look"
              className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
          </div>
          <div className="relative z-[2] flex flex-col items-center justify-center gap-3 bg-[#1a1a1a]/92 px-8 py-6 text-center backdrop-blur-md">
            <p className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.35em] text-[#f68b1e]">
            New season
          </p>
            <p className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
              Tailored calm — pin-worthy boards start here.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/shop" className={ctaPrimary}>
                Shop new arrivals
              </Link>
              <Link to="/shop?search=sneaker" className={ctaGhost}>
                Explore sneakers
              </Link>
            </div>
          </div>
          <div className="relative min-h-[180px]">
            <img
              src={IMG_MALE_SNEAKERS}
              alt="Street sneakers editorial"
              className="absolute inset-0 h-full w-full scale-x-[-1] object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/50 to-transparent" />
          </div>
        </div>
      </div>

    </section>
  )
}
