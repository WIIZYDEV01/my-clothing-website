import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { primeCartBellAudio } from '../lib/playCartBell'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

/**
 * Shared shell: navbar, main scroll area, footer.
 */
export function Layout() {
  useEffect(() => {
    primeCartBellAudio()
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
