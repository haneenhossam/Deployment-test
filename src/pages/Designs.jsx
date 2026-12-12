import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import DesignCard from '../components/DesignCard.jsx'
import { CATEGORIES, COLLECTIONS, DESIGNS, DESIGNERS, STATUSES } from '../data/catalog.js'

export default function Designs() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || ''
  const collection = params.get('collection') || ''
  const status = params.get('status') || ''
  const designer = params.get('designer') || ''
  const q = params.get('q') || ''
  const sort = params.get('sort') || 'featured'

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    let list = DESIGNS.filter(
      (d) =>
        (!category || d.category === category) &&
        (!collection || d.collection === collection) &&
        (!status || d.status === status) &&
        (!designer || d.designer === designer) &&
        (!term ||
          d.name.toLowerCase().includes(term) ||
          d.code.toLowerCase().includes(term) ||
          d.description.toLowerCase().includes(term)),
    )
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'newest') list = [...list].sort((a, b) => b.year - a.year || b.code.localeCompare(a.code))
    if (sort === 'featured') list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured))
    return list
  }, [category, collection, status, designer, q, sort])

  const activeCollection = COLLECTIONS.find((c) => c.slug === collection)
  const hasFilters = category || collection || status || designer || q

  return (
    <div className="container page">
      <header className="page-head">
        <span className="eyebrow">{activeCollection ? activeCollection.season : 'The archive'}</span>
        <h1>{activeCollection ? activeCollection.name : 'All designs'}</h1>
        <p className="lead">
          {activeCollection
            ? activeCollection.description
            : 'Every design in the Aurelle archive, from early concepts to finished pieces. Filter by category, collection or stage.'}
        </p>
      </header>

      <div className="chip-row" role="group" aria-label="Category">
        <button className={`chip ${!category ? 'is-active' : ''}`} onClick={() => set('category', '')}>All</button>
        {CATEGORIES.map((c) => (
          <button key={c} className={`chip ${category === c ? 'is-active' : ''}`} onClick={() => set('category', category === c ? '' : c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="toolbar">
        <label className="search">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input type="search" placeholder="Search name, code or detail…" value={q} onChange={(e) => set('q', e.target.value)} />
        </label>
        <select value={collection} onChange={(e) => set('collection', e.target.value)} aria-label="Collection">
          <option value="">All collections</option>
          {COLLECTIONS.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <select value={status} onChange={(e) => set('status', e.target.value)} aria-label="Stage">
          <option value="">Any stage</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={designer} onChange={(e) => set('designer', e.target.value)} aria-label="Designer">
          <option value="">Any designer</option>
          {DESIGNERS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <select value={sort} onChange={(e) => set('sort', e.target.value)} aria-label="Sort">
          <option value="featured">Featured first</option>
          <option value="newest">Newest</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>

      <div className="result-bar">
        <span>{results.length} {results.length === 1 ? 'design' : 'designs'}</span>
        {hasFilters && (
          <button className="link-btn" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
        )}
      </div>

      {results.length ? (
        <div className="design-grid">
          {results.map((d) => <DesignCard key={d.id} design={d} />)}
        </div>
      ) : (
        <div className="empty">
          <h3>Nothing on the bench matches.</h3>
          <p>Try removing a filter or searching for something broader.</p>
          <button className="btn btn-dark" onClick={() => setParams({}, { replace: true })}>Reset</button>
        </div>
      )}
    </div>
  )
}
