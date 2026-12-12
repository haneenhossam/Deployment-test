import { Link } from 'react-router-dom'
import { COLLECTIONS } from '../data/catalog.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="logo logo-light">
            <span className="logo-mark">Aurelle</span>
            <span className="logo-sub">Atelier</span>
          </div>
          <p className="footer-note">
            A design portfolio of jewelry and accessories. Every piece shown here is a design study, nothing is for sale.
          </p>
        </div>
        <div>
          <h4>Collections</h4>
          {COLLECTIONS.map((c) => (
            <Link key={c.slug} to={`/designs?collection=${c.slug}`}>
              {c.name}
            </Link>
          ))}
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/designs">All designs</Link>
          <Link to="/studio">The studio</Link>
          <Link to="/moodboard">Your moodboard</Link>
        </div>
        <div>
          <h4>Studio</h4>
          <span>14 Rue des Orfèvres</span>
          <span>studio@aurelle.example</span>
          <span>By appointment only</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Aurelle Atelier · fictional studio, sample data</span>
        <span>Designed &amp; drawn in-house</span>
      </div>
    </footer>
  )
}
