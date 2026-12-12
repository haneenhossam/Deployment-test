import { Link } from 'react-router-dom'
import ProductArt from '../components/ProductArt.jsx'
import { DESIGNERS, DESIGNS } from '../data/catalog.js'

const VALUES = [
  { title: 'Drawn by hand', text: 'No design enters CAD until it works as a pencil drawing.' },
  { title: 'Worn before it is finished', text: 'Every prototype is lived in by the team for at least two weeks.' },
  { title: 'Small, honest materials', text: 'Recycled gold and silver, traceable stones, vegetable-tanned leather.' },
]

export default function Studio() {
  return (
    <div className="container page">
      <header className="page-head studio-head">
        <div>
          <span className="eyebrow">The studio</span>
          <h1>A small bench with a long memory.</h1>
          <p className="lead">
            Aurelle Atelier was founded in 2019 as a two-person workshop. Today four designers share one long table,
            a wall of sketches and a single rule: if it is not comfortable, it is not finished.
          </p>
        </div>
        <div className="studio-art">
          <ProductArt category="Watches" metal="gold" stone="onyx" />
        </div>
      </header>

      <div className="values">
        {VALUES.map((v) => (
          <div key={v.title}>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        ))}
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Team</span>
            <h2>Designers</h2>
          </div>
        </div>
        <div className="designer-grid">
          {DESIGNERS.map((p) => {
            const count = DESIGNS.filter((d) => d.designer === p.id).length
            return (
              <article key={p.id} className="designer-card">
                <span className="avatar avatar-lg" style={{ background: p.color }}>{p.initials}</span>
                <h3>{p.name}</h3>
                <span className="role">{p.role} · {p.city}</span>
                <p>{p.bio}</p>
                <Link to={`/designs?designer=${p.id}`} className="link-arrow">{count} designs →</Link>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
