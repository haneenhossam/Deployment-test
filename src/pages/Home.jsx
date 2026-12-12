import { Link } from 'react-router-dom'
import ProductArt from '../components/ProductArt.jsx'
import DesignCard from '../components/DesignCard.jsx'
import { CATEGORIES, COLLECTIONS, DESIGNS, DESIGNERS } from '../data/catalog.js'

const STEPS = [
  { n: '01', title: 'Sketch', text: 'Every piece begins as pencil on paper. Around a dozen drawings per design before one survives.' },
  { n: '02', title: 'Model', text: 'Surviving sketches are sculpted in wax or modelled in CAD to test proportion and comfort.' },
  { n: '03', title: 'Prototype', text: 'A first casting is worn for two weeks by the studio team, then adjusted again.' },
  { n: '04', title: 'Final', text: 'Only once it feels effortless to wear is a design archived as final.' },
]

export default function Home() {
  const featured = DESIGNS.filter((d) => d.featured).slice(0, 8)

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Design portfolio · Est. 2019</span>
            <h1>
              Objects of <em>quiet</em> ornament.
            </h1>
            <p className="lead">
              Aurelle is an independent atelier designing jewelry, timepieces, eyewear and leather goods. This is our
              archive: {DESIGNS.length} designs across {COLLECTIONS.length} collections, shown exactly as they left the bench.
            </p>
            <div className="hero-actions">
              <Link to="/designs" className="btn btn-dark">Browse the designs</Link>
              <Link to="/collections" className="btn btn-ghost">View collections</Link>
            </div>
            <dl className="hero-stats">
              <div><dt>{DESIGNS.length}</dt><dd>Designs</dd></div>
              <div><dt>{CATEGORIES.length}</dt><dd>Categories</dd></div>
              <div><dt>{DESIGNERS.length}</dt><dd>Designers</dd></div>
            </dl>
          </div>
          <div className="hero-art">
            <div className="hero-tile tile-a" style={{ background: '#E3DEE8' }}>
              <ProductArt category="Rings" metal="gold" stone="sapphire" />
            </div>
            <div className="hero-tile tile-b" style={{ background: '#F2E3D2' }}>
              <ProductArt category="Earrings" metal="rose" stone="ruby" />
            </div>
            <div className="hero-tile tile-c" style={{ background: '#DDE8E5' }}>
              <ProductArt category="Necklaces" metal="gold" stone="opal" />
            </div>
            <span className="hero-caption">AU-0101 · Tide Solitaire, first sketch</span>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...CATEGORIES, ...CATEGORIES, ...CATEGORIES].map((c, i) => (
            <span key={i}>{c} <i>✦</i></span>
          ))}
        </div>
      </div>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Collections</span>
            <h2>Four stories, one hand.</h2>
          </div>
          <Link to="/collections" className="link-arrow">All collections →</Link>
        </div>
        <div className="collection-grid">
          {COLLECTIONS.map((c) => {
            const items = DESIGNS.filter((d) => d.collection === c.slug)
            const lead = items[0]
            return (
              <Link key={c.slug} to={`/designs?collection=${c.slug}`} className="collection-card" style={{ background: c.tone }}>
                <div className="collection-card-art">
                  <ProductArt category={lead.category} metal={lead.variants[0].metal} stone={lead.variants[0].stone} />
                </div>
                <div className="collection-card-body">
                  <span className="season">{c.season}</span>
                  <h3 style={{ color: c.accent }}>{c.name}</h3>
                  <p>{c.tagline}</p>
                  <span className="count-pill">{items.length} designs</span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Featured</span>
            <h2>Fresh from the bench.</h2>
          </div>
          <Link to="/designs" className="link-arrow">See all {DESIGNS.length} →</Link>
        </div>
        <div className="design-grid">
          {featured.map((d) => (
            <DesignCard key={d.id} design={d} />
          ))}
        </div>
      </section>

      <section className="section process">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow eyebrow-light">Process</span>
              <h2>From pencil to final.</h2>
            </div>
          </div>
          <ol className="process-grid">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">The studio</span>
            <h2>The people at the bench.</h2>
          </div>
          <Link to="/studio" className="link-arrow">Meet the team →</Link>
        </div>
        <div className="designer-strip">
          {DESIGNERS.map((p) => (
            <div key={p.id} className="designer-chip">
              <span className="avatar" style={{ background: p.color }}>{p.initials}</span>
              <div>
                <strong>{p.name}</strong>
                <span>{p.role} · {p.city}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container">
        <div className="notice">
          <p>
            <em>A note:</em> Aurelle is a design showcase. The pieces in this archive are not sold online, they exist to
            document how each idea was drawn, tested and refined.
          </p>
        </div>
      </section>
    </>
  )
}
