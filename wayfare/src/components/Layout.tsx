import { NavLink, Outlet } from 'react-router-dom'

export function Layout() {
  return (
    <div className="shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          Wayfare
        </NavLink>
        <nav className="nav" aria-label="Primary">
          <NavLink to="/explore">Explore</NavLink>
          <NavLink to="/trips">My trips</NavLink>
        </nav>
      </header>
      <p className="sample-banner">
        Sample catalog for planning. Destinations and itineraries are curated notes, not live bookings or weather.
      </p>
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <p>Wayfare keeps saved trips in this browser.</p>
      </footer>
    </div>
  )
}
