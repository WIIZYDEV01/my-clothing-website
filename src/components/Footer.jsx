/**
 * Site footer — simple brand + legal placeholders.
 */
export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#1a1a1a]/10 bg-[#1a1a1a] text-[#f7f4ef]/90">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg font-semibold">
              Loom &amp; Line
            </p>
            <p className="mt-1 max-w-sm text-sm text-[#f7f4ef]/60">
              Modern essentials for every wardrobe. Designed to last beyond the season.
            </p>
          </div>
          <p className="text-xs text-[#f7f4ef]/50">
            © {new Date().getFullYear()} Loom &amp; Line. Demo storefront.
          </p>
        </div>
      </div>
    </footer>
  )
}
