import { useEffect, useMemo, useState } from 'react'
import { products, CATEGORIES, COLLECTIONS, DESIGNERS, METALS, getCollection } from './data/products.js'
import ProductArt from './components/ProductArt.jsx'
import ProductModal from './components/ProductModal.jsx'

export default function App() {
  const [category, setCategory] = useState('all')
  const [collection, setCollection] = useState('all')
  const [metal, setMetal] = useState('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [active, setActive] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = products.filter((p) =>
      (category === 'all' || p.category === category) &&
      (collection === 'all' || p.collection === collection) &&
      (metal === 'all' || p.metal === metal) &&
      (!q || [p.name, p.stoneName, p.designer, p.id, ...p.tags].join(' ').toLowerCase().includes(q))
    )
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'newest') list = [...list].sort((a, b) => b.year - a.year || b.id.localeCompare(a.id))
    if (sort === 'featured') list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    return list
  }, [category, collection, metal, query, sort])

  const counts = useMemo(() => Object.fromEntries(
    CATEGORIES.map((c) => [c.id, c.id === 'all' ? products.length : products.filter((p) => p.category === c.id).length])
  ), [])

  const reset = () => { setCategory('all'); setCollection('all'); setMetal('all'); setQuery('') }
  const openCollection = (id) => {
    reset(); setCollection(id)
    document.getElementById('designs')?.scrollIntoView({ behavior: 'smooth' })
  }

  const heroPieces = ['LN-201', 'LN-303', 'LN-103'].map((id) => products.find((p) => p.id === id))

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
        <a href="#top" className="brand">
          <span className="brand__mark" aria-hidden>☾</span>
          <span>Lunessa<em>Atelier</em></span>
        </a>
        <nav>
          <a href="#designs">Designs</a>
          <a href="#collections">Collections</a>
          <a href="#atelier">The Atelier</a>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero__text">
            <p className="eyebrow">Design Archive · Est. Cairo 2019</p>
            <h1>Jewelry & accessories<br /><i>drawn by moonlight.</i></h1>
            <p className="lede">
              A living portfolio of every piece our atelier has designed — rings, chains, timepieces and leather goods,
              shown as they were imagined, before they ever met a workbench.
            </p>
            <div className="hero__cta">
              <a className="btn btn--dark" href="#designs">Explore the designs</a>
              <a className="btn btn--ghost" href="#collections">View collections</a>
            </div>
            <dl className="stats">
              <div><dt>{products.length}</dt><dd>Designs</dd></div>
              <div><dt>{COLLECTIONS.length}</dt><dd>Collections</dd></div>
              <div><dt>{DESIGNERS.length}</dt><dd>Designers</dd></div>
            </dl>
          </div>
          <div className="hero__art">
            {heroPieces.map((p, i) => (
              <button key={p.id} className={`hero__tile hero__tile--${i}`} onClick={() => setActive(p)}>
                <ProductArt product={p} />
                <span className="hero__label">{p.id} · {p.name}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="marquee" aria-hidden>
          <div className="marquee__track">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k}>Tidal ✦ Desert Bloom ✦ Nocturne ✦ Atelier Classics ✦ Handcrafted in small batches ✦ Recycled metals ✦ Ethically sourced stones ✦&nbsp;</span>
            ))}
          </div>
        </div>

        {/* DESIGNS */}
        <section id="designs" className="section">
          <div className="section__head">
            <div>
              <p className="eyebrow">The Archive</p>
              <h2>All designs</h2>
            </div>
            <div className="search">
              <input
                type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, stone, designer…" aria-label="Search designs"
              />
            </div>
          </div>

          <div className="chips" role="tablist">
            {CATEGORIES.map((c) => (
              <button key={c.id} role="tab" aria-selected={category === c.id}
                className={`chip ${category === c.id ? 'chip--on' : ''}`} onClick={() => setCategory(c.id)}>
                {c.label} <small>{counts[c.id]}</small>
              </button>
            ))}
          </div>

          <div className="toolbar">
            <label>Collection
              <select value={collection} onChange={(e) => setCollection(e.target.value)}>
                <option value="all">All collections</option>
                {COLLECTIONS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
            <div className="metals" aria-label="Filter by metal">
              <button className={`metal ${metal === 'all' ? 'metal--on' : ''}`} onClick={() => setMetal('all')}>Any metal</button>
              {Object.entries(METALS).map(([id, mt]) => (
                <button key={id} title={mt.label} className={`metal ${metal === id ? 'metal--on' : ''}`} onClick={() => setMetal(id)}>
                  <span className="dot" style={{ background: `linear-gradient(135deg, ${mt.shine}, ${mt.color})` }} />
                  {mt.short}
                </button>
              ))}
            </div>
            <label>Sort
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured first</option>
                <option value="newest">Newest</option>
                <option value="name">Name A–Z</option>
              </select>
            </label>
          </div>

          <p className="result-count">
            Showing <b>{filtered.length}</b> of {products.length} designs
            {(category !== 'all' || collection !== 'all' || metal !== 'all' || query) && (
              <button className="link" onClick={reset}>Clear filters</button>
            )}
          </p>

          {filtered.length ? (
            <div className="grid">
              {filtered.map((p, i) => (
                <article key={p.id} className="card" style={{ animationDelay: `${i * 40}ms` }}>
                  <button className="card__media" onClick={() => setActive(p)} aria-label={`View ${p.name}`}>
                    <ProductArt product={p} />
                    {p.featured && <span className="badge">Featured</span>}
                    <span className="card__view">View design →</span>
                  </button>
                  <div className="card__body">
                    <div className="card__meta">
                      <span>{p.id}</span>
                      <span>{getCollection(p.collection).name}</span>
                    </div>
                    <h3>{p.name}</h3>
                    <p>{METALS[p.metal].label} · {p.stoneName === 'No Stone' ? 'Pure metal' : p.stoneName}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty">
              <p>No designs match those filters.</p>
              <button className="btn btn--ghost" onClick={reset}>Show everything</button>
            </div>
          )}
        </section>

        {/* COLLECTIONS */}
        <section id="collections" className="section section--tint">
          <div className="section__head">
            <div>
              <p className="eyebrow">Stories in metal</p>
              <h2>Collections</h2>
            </div>
          </div>
          <div className="collections">
            {COLLECTIONS.map((c) => {
              const items = products.filter((p) => p.collection === c.id)
              return (
                <article key={c.id} className="collection" style={{ '--c1': c.swatch[0], '--c2': c.swatch[1] }}>
                  <div className="collection__art">
                    {items.slice(0, 3).map((p) => <ProductArt key={p.id} product={p} />)}
                  </div>
                  <div className="collection__body">
                    <p className="eyebrow">{c.season}</p>
                    <h3>{c.name}</h3>
                    <p>{c.blurb}</p>
                    <div className="collection__foot">
                      <span className="swatches">{c.swatch.map((s) => <i key={s} style={{ background: s }} />)}</span>
                      <button className="link" onClick={() => openCollection(c.id)}>{items.length} designs →</button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* ATELIER */}
        <section id="atelier" className="section atelier">
          <div className="atelier__intro">
            <p className="eyebrow">The Atelier</p>
            <h2>From sketch to<br /><i>something you keep.</i></h2>
            <p>
              Lunessa began as a single sketchbook on a balcony in Zamalek. Today four designers across three
              countries share it. Every design here starts as a pencil line and is refined over months before it is
              ever cast.
            </p>
          </div>
          <ol className="process">
            {[
              ['Sketch', 'Hundreds of drawings, a handful of ideas worth keeping.'],
              ['Model', 'Forms carved in wax and tested on the hand, ear and wrist.'],
              ['Refine', 'Proportions adjusted to fractions of a millimetre.'],
              ['Archive', 'Each final design is catalogued and given its LN code.'],
            ].map(([t, d], i) => (
              <li key={t}><span>0{i + 1}</span><h4>{t}</h4><p>{d}</p></li>
            ))}
          </ol>
          <div className="team">
            {DESIGNERS.map((d) => (
              <div key={d.name} className="person">
                <div className="avatar">{d.name.split(' ').map((w) => w[0]).join('')}</div>
                <div>
                  <h4>{d.name}</h4>
                  <p>{d.role} · {d.city}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="brand brand--light"><span className="brand__mark">☾</span><span>Lunessa<em>Atelier</em></span></div>
        <p>A design showcase. Pieces shown are concepts and are not offered for sale.</p>
        <p className="footer__small">© {new Date().getFullYear()} Lunessa Atelier · Cairo · Florence · Kyoto</p>
      </footer>

      {active && <ProductModal product={active} onClose={() => setActive(null)} onSelect={setActive} />}
    </>
  )
}
