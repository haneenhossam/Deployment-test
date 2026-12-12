import { Link } from 'react-router-dom'
import ProductArt from '../components/ProductArt.jsx'
import { COLLECTIONS, DESIGNS } from '../data/catalog.js'

export default function Collections() {
  return (
    <div className="container page">
      <header className="page-head">
        <span className="eyebrow">Collections</span>
        <h1>Each collection starts with a single word.</h1>
        <p className="lead">Tidal, Nocturne, Desert Bloom, Meridian. Four moods, drawn over two years by the same small team.</p>
      </header>

      <div className="collection-bands">
        {COLLECTIONS.map((c, i) => {
          const items = DESIGNS.filter((d) => d.collection === c.slug)
          return (
            <article key={c.slug} className={`band ${i % 2 ? 'band-flip' : ''}`} style={{ background: c.tone }}>
              <div className="band-copy">
                <span className="season">{c.season}</span>
                <h2 style={{ color: c.accent }}>{c.name}</h2>
                <p className="band-tagline">{c.tagline}</p>
                <p>{c.description}</p>
                <ul className="band-list">
                  {items.map((d) => (
                    <li key={d.id}>
                      <Link to={`/designs/${d.id}`}>{d.name}</Link>
                      <span>{d.category}</span>
                    </li>
                  ))}
                </ul>
                <Link to={`/designs?collection=${c.slug}`} className="btn btn-dark">View {items.length} designs</Link>
              </div>
              <div className="band-art">
                {items.slice(0, 3).map((d) => (
                  <Link key={d.id} to={`/designs/${d.id}`} className="band-tile" aria-label={d.name}>
                    <ProductArt category={d.category} metal={d.variants[0].metal} stone={d.variants[0].stone} />
                  </Link>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
