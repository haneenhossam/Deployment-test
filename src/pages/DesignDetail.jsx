import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductArt from '../components/ProductArt.jsx'
import DesignCard from '../components/DesignCard.jsx'
import { SaveButton } from '../components/Moodboard.jsx'
import { DESIGNS, METALS, STATUSES, STONES, getCollection, getDesign, getDesigner } from '../data/catalog.js'
import NotFound from './NotFound.jsx'

const STAGES = ['Sketch', ...STATUSES]

export default function DesignDetail() {
  const { id } = useParams()
  return <Detail key={id} id={id} />
}

function Detail({ id }) {
  const design = getDesign(id)
  const [vi, setVi] = useState(0)

  if (!design) return <NotFound />

  const variant = design.variants[Math.min(vi, design.variants.length - 1)]
  const col = getCollection(design.collection)
  const designer = getDesigner(design.designer)
  const stageIndex = STAGES.indexOf(design.status)
  const idx = DESIGNS.indexOf(design)
  const prev = DESIGNS[(idx - 1 + DESIGNS.length) % DESIGNS.length]
  const next = DESIGNS[(idx + 1) % DESIGNS.length]
  const related = DESIGNS.filter((d) => d.id !== design.id && (d.collection === design.collection || d.category === design.category)).slice(0, 4)

  return (
    <div className="container page" key={design.id}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/designs">Designs</Link>
        <span>/</span>
        <Link to={`/designs?collection=${col.slug}`}>{col.name}</Link>
        <span>/</span>
        <span aria-current="page">{design.name}</span>
      </nav>

      <div className="detail-grid">
        <div className="detail-media">
          <div className="detail-art" style={{ background: col.tone }}>
            <ProductArt category={design.category} metal={variant.metal} stone={variant.stone} />
            <span className={`status status-${design.status.toLowerCase()}`}>{design.status}</span>
          </div>
          <div className="thumb-row">
            {design.variants.map((v, i) => (
              <button
                key={v.label}
                className={`thumb ${i === vi ? 'is-active' : ''}`}
                style={{ background: col.tone }}
                onClick={() => setVi(i)}
                aria-label={`Show ${v.label}`}
              >
                <ProductArt category={design.category} metal={v.metal} stone={v.stone} />
              </button>
            ))}
          </div>
        </div>

        <div className="detail-info">
          <span className="code">{design.code} · {design.year}</span>
          <h1>{design.name}</h1>
          <p className="detail-meta">
            <Link to={`/designs?collection=${col.slug}`} style={{ color: col.accent }}>{col.name}</Link> · {design.category}
          </p>
          <p className="lead">{design.description}</p>

          <div className="variant-block">
            <span className="label">Finish · <strong>{variant.label}</strong></span>
            <div className="variant-row">
              {design.variants.map((v, i) => (
                <button key={v.label} className={`variant ${i === vi ? 'is-active' : ''}`} onClick={() => setVi(i)}>
                  <span className="variant-swatch">
                    <i style={{ background: METALS[v.metal].base }} />
                    <i style={{ background: STONES[v.stone].base }} />
                  </span>
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <SaveButton id={design.id} large />

          <dl className="specs">
            <div><dt>Metal</dt><dd>{METALS[variant.metal].name}</dd></div>
            <div><dt>{design.category === 'Bags' ? 'Leather tone' : design.category === 'Eyewear' ? 'Lens tint' : 'Stone'}</dt><dd>{STONES[variant.stone].name}</dd></div>
            <div><dt>Dimensions</dt><dd>{design.dimensions}</dd></div>
            <div><dt>Sketches archived</dt><dd>{design.sketches}</dd></div>
            <div>
              <dt>Designer</dt>
              <dd><Link to={`/designs?designer=${designer.id}`}>{designer.name}</Link>, {designer.city}</dd>
            </div>
          </dl>

          <div className="stage-track">
            <span className="label">Design stage</span>
            <ol>
              {STAGES.map((s, i) => (
                <li key={s} className={i <= stageIndex ? 'done' : ''}>
                  <span className="dot" />
                  {s}
                </li>
              ))}
            </ol>
          </div>

          <div className="tag-row">
            {design.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>
      </div>

      <div className="pager">
        <Link to={`/designs/${prev.id}`}>← {prev.name}</Link>
        <Link to={`/designs/${next.id}`}>{next.name} →</Link>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <div>
              <span className="eyebrow">Related</span>
              <h2>You might also study</h2>
            </div>
          </div>
          <div className="design-grid">
            {related.map((d) => <DesignCard key={d.id} design={d} />)}
          </div>
        </section>
      )}
    </div>
  )
}
