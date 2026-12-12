import { Link } from 'react-router-dom'
import DesignCard from '../components/DesignCard.jsx'
import { useMoodboard } from '../components/Moodboard.jsx'
import { DESIGNS } from '../data/catalog.js'

export default function MoodboardPage() {
  const { saved } = useMoodboard()
  const items = DESIGNS.filter((d) => saved.includes(d.id))

  return (
    <div className="container page">
      <header className="page-head">
        <span className="eyebrow">Your moodboard</span>
        <h1>Pieces you have pinned.</h1>
        <p className="lead">Tap the heart on any design to keep it here. Your moodboard is saved in this browser only.</p>
      </header>
      {items.length ? (
        <div className="design-grid">
          {items.map((d) => <DesignCard key={d.id} design={d} />)}
        </div>
      ) : (
        <div className="empty">
          <h3>Your moodboard is empty.</h3>
          <p>Browse the archive and save the designs that speak to you.</p>
          <Link to="/designs" className="btn btn-dark">Browse designs</Link>
        </div>
      )}
    </div>
  )
}
