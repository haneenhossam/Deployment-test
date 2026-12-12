import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useMoodboard } from './Moodboard.jsx'

export default function Header() {
  const { saved } = useMoodboard()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="Aurelle Atelier home">
          <span className="logo-mark">Aurelle</span>
          <span className="logo-sub">Atelier</span>
        </Link>
        <button className="menu-toggle" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
        <nav className={`nav ${open ? 'is-open' : ''}`}>
          <NavLink to="/designs">Designs</NavLink>
          <NavLink to="/collections">Collections</NavLink>
          <NavLink to="/studio">Studio</NavLink>
          <NavLink to="/moodboard" className="nav-moodboard">
            Moodboard <span className="count">{saved.length}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
