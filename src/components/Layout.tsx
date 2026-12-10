import { Link, NavLink, Outlet } from "react-router"

// Page shell shared by every page: navbar on top, page content in the middle, footer at the bottom.
// <Outlet /> is where React Router puts the current page (Home or GameDetails).

export default function Layout() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-2 py-1 hover:text-cyan-300 ${isActive ? "text-cyan-300" : "text-white"}`

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-black border-b border-white/20">
        <nav className="flex items-center gap-4 px-4 py-2">
          <Link to="/">
            <img src="/images/crosshair.png" alt="GamingAdmin logo" className="h-12 w-auto" />
          </Link>
          <NavLink to="/" end className={linkClass}>Games</NavLink>
        </nav>
      </header>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>

      <footer className="bg-black/70 border-t border-white/20 py-3 px-4 text-sm">
        &copy; 2026 - GamingAdmin
      </footer>
    </div>
  )
}
