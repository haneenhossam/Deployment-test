import { Link } from 'react-router-dom'
import ProductArt from './ProductArt.jsx'
import { SaveButton } from './Moodboard.jsx'
import { getCollection } from '../data/catalog.js'

export default function DesignCard({ design }) {
  const col = getCollection(design.collection)
  const v = design.variants[0]
  return (
    <Link to={`/designs/${design.id}`} className="design-card">
      <div className="design-card-art" style={{ background: col.tone }}>
        <ProductArt category={design.category} metal={v.metal} stone={v.stone} />
        <SaveButton id={design.id} />
        <span className={`status status-${design.status.toLowerCase()}`}>{design.status}</span>
      </div>
      <div className="design-card-body">
        <span className="code">{design.code}</span>
        <h3>{design.name}</h3>
        <p>
          {col.name} · {design.category}
        </p>
        <div className="mini-swatches">
          {design.variants.map((x) => (
            <span key={x.label} title={x.label} className={`swatch-dot metal-${x.metal}`} />
          ))}
        </div>
      </div>
    </Link>
  )
}
