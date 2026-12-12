import { useEffect } from 'react'
import ProductArt from './ProductArt.jsx'
import { products, METALS, CATEGORIES, getCollection } from '../data/products.js'

export default function ProductModal({ product, onClose, onSelect }) {
  const collection = getCollection(product.collection)
  const idx = products.findIndex((p) => p.id === product.id)
  const prev = products[(idx - 1 + products.length) % products.length]
  const next = products[(idx + 1) % products.length]
  const related = products
    .filter((p) => p.id !== product.id && (p.collection === product.collection || p.category === product.category))
    .slice(0, 4)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onSelect(next)
      if (e.key === 'ArrowLeft') onSelect(prev)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [onClose, onSelect, next, prev])

  return (
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true" aria-label={product.name}>
      <div className="modal__panel" onClick={(e) => e.stopPropagation()} key={product.id}>
        <button className="modal__close" onClick={onClose} aria-label="Close">×</button>
        <div className="modal__art">
          <ProductArt product={product} />
          <div className="modal__nav">
            <button onClick={() => onSelect(prev)} aria-label="Previous design">←</button>
            <span>{idx + 1} / {products.length}</span>
            <button onClick={() => onSelect(next)} aria-label="Next design">→</button>
          </div>
        </div>
        <div className="modal__info">
          <p className="eyebrow">{product.id} · {collection.name} · {product.year}</p>
          <h2>{product.name}</h2>
          <p className="modal__desc">{product.description}</p>

          <dl className="specs">
            <div><dt>Category</dt><dd>{CATEGORIES.find((c) => c.id === product.category).label.replace(/s$/, '')}</dd></div>
            <div><dt>Metal</dt><dd><span className="dot" style={{ background: METALS[product.metal].color }} />{METALS[product.metal].label}</dd></div>
            <div><dt>Stone / Material</dt><dd><span className="dot" style={{ background: product.stone }} />{product.stoneName}</dd></div>
            <div><dt>Designer</dt><dd>{product.designer}</dd></div>
          </dl>

          <h4>Design notes</h4>
          <ul className="notes">{product.details.map((d) => <li key={d}>{d}</li>)}</ul>

          <div className="tags">{product.tags.map((t) => <span key={t}>#{t}</span>)}</div>

          {related.length > 0 && (
            <>
              <h4>You may also like</h4>
              <div className="related">
                {related.map((p) => (
                  <button key={p.id} onClick={() => onSelect(p)} title={p.name}>
                    <ProductArt product={p} />
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
