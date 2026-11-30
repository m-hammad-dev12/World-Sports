import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { CATEGORIES, PRODUCTS, productMatches } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

// Sports that exist only as custom kits — no off-the-shelf catalogue products.
const CUSTOM_ONLY_SPORTS = {
  basketball: 'Basketball',
  volleyball: 'Volleyball',
  baseball: 'Baseball',
  'martial-arts': 'Martial Arts',
}

const SPORT_LABELS = Object.fromEntries(
  CATEGORIES.map((c) => [c.sport, c.label]),
)

const SORT_OPTIONS = ['featured', 'newest', 'alphabetical']

function Shop() {
  const { sport: sportParam } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const q = searchParams.get('q') || ''
  const subcategoryParam = searchParams.get('subcategory') || ''
  const customizableParam = searchParams.get('customizable') || ''
  // m3: sort lives in the URL like q/subcategory/customizable, so a
  // refresh or a shared link preserves it. 'featured' is the default
  // and is not written to the URL.
  const sortParam = searchParams.get('sort') || ''
  const sort = SORT_OPTIONS.includes(sortParam) ? sortParam : 'featured'

  const sportKey = (sportParam || '').toLowerCase()
  const knownSport = SPORT_LABELS[sportKey]
  // Unknown sport param: show all products.
  const activeSport = knownSport ? sportKey : null
  const customOnlyLabel = CUSTOM_ONLY_SPORTS[sportKey]

  // m4: the title names the sport when one is selected, so
  // /shop/cricket and /shop/badminton are distinguishable.
  const shopTitle = customOnlyLabel
    ? `${customOnlyLabel} Custom Kits | AR Sports Islamabad`
    : activeSport
      ? `Shop ${SPORT_LABELS[activeSport]} | AR Sports Islamabad`
      : 'Shop Sportswear | AR Sports Islamabad'
  useDocumentTitle(
    shopTitle,
    // m4-adjacent: the description names the sport too, so each
    // /shop/:sport route has its own meta description, not just its
    // own title. All wording is from verified catalogue facts.
    customOnlyLabel
      ? `${customOnlyLabel} custom kits from AR Sports Islamabad — design your own team kit and request a quote on WhatsApp. Price on Request.`
      : activeSport
        ? `Shop ${SPORT_LABELS[activeSport]} gear from AR Sports Islamabad — equipment, apparel and custom kits. Price on Request.`
        : 'Shop cricket, football, badminton, tennis and padel gear from AR Sports Islamabad — equipment, apparel and custom kits. Price on Request.',
  )

  const categories = useMemo(() => {
    const pool = activeSport
      ? PRODUCTS.filter((p) => p.sport === activeSport)
      : PRODUCTS
    return [...new Set(pool.map((p) => p.category))]
  }, [activeSport])
  const [category, setCategory] = useState('all')

  // A sport change (e.g. clicking a sport chip) must not leave a stale
  // category behind that zeroes the list.
  useEffect(() => {
    setCategory('all')
  }, [sportParam])

  const subcategories = useMemo(() => {
    const pool = PRODUCTS.filter(
      (p) =>
        (!activeSport || p.sport === activeSport) &&
        (category === 'all' || p.category === category),
    )
    return [...new Set(pool.map((p) => p.subcategory))].filter(Boolean)
  }, [activeSport, category])

  // The subcategory URL param can go stale when the sport or category
  // changes (e.g. a sport chip click while "Football Kits" is selected).
  // Only a subcategory that is actually offered for the active filters
  // counts; a stale one is cleared from the URL so the select never
  // renders blank and the list never zeroes out.
  const effectiveSubcategory = subcategories.includes(subcategoryParam)
    ? subcategoryParam
    : ''
  useEffect(() => {
    if (subcategoryParam && !subcategories.includes(subcategoryParam)) {
      const next = new URLSearchParams(searchParams)
      next.delete('subcategory')
      setSearchParams(next, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subcategoryParam, subcategories])

  const typeFilter = customizableParam === '1' || customizableParam === 'true' ? 'customizable' : 'all'

  const filtered = useMemo(() => {
    let list = [...PRODUCTS]
    if (activeSport) list = list.filter((p) => p.sport === activeSport)
    if (category !== 'all') list = list.filter((p) => p.category === category)
    if (effectiveSubcategory) list = list.filter((p) => p.subcategory === effectiveSubcategory)
    if (typeFilter === 'customizable') list = list.filter((p) => p.customizable)
    if (q.trim()) list = list.filter((p) => productMatches(p, q))
    if (sort === 'newest') list.reverse()
    else if (sort === 'alphabetical')
      list.sort((a, b) => a.name.localeCompare(b.name))
    else list.sort((a, b) => Number(b.featured) - Number(a.featured))
    return list
  }, [activeSport, category, effectiveSubcategory, typeFilter, q, sort])

  const updateParams = (patch) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setSearchParams(next, { replace: true })
  }

  const clearFilters = () => {
    setCategory('all')
    // Navigate (not just clear the query string) so the :sport route
    // param is cleared too — otherwise "Clear Filters" leaves the sport.
    // The sort param is cleared with it (it lives in the URL now).
    navigate('/shop', { replace: true })
  }

  const hasActiveFilters =
    q || effectiveSubcategory || typeFilter === 'customizable' || category !== 'all' || activeSport

  const heading = customOnlyLabel
    ? `${customOnlyLabel} — Custom Kits`
    : activeSport
      ? `Shop ${SPORT_LABELS[activeSport]}`
      : 'Shop All Products'

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">
          Catalogue
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-heading sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-bodytext">
          Browse the AR Sports catalogue. Every product is Price on Request — ask on WhatsApp for a quotation.
        </p>
        <span className="mt-4 red-rule" aria-hidden="true" />
      </motion.div>

      {/* Custom-only sport: dedicated empty state */}
      {customOnlyLabel ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-10 border border-borderline bg-brand-mist p-8 text-center sm:p-12"
        >
          <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-heading">
            {customOnlyLabel} isn&rsquo;t in the off-the-shelf catalogue — it&rsquo;s
            available as a custom kit.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-bodytext">
            {customOnlyLabel} uniforms and kits are made to order for your team.
            Share your requirements and we will quote on WhatsApp.
          </p>
          <Link
            to={`/customizer?sport=${sportKey}`}
            className="btn-primary mt-6 px-6 py-3"
          >
            Design a custom {customOnlyLabel.toLowerCase()} kit
          </Link>
          <p className="mt-4">
            <Link to="/shop" className="text-sm font-semibold text-primary hover:underline">
              Browse all products
            </Link>
          </p>
        </motion.div>
      ) : (
        <>
          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-10"
          >
            {/* Sport chips */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by sport">
              <Link
                to="/shop"
                className={`rounded-sm border px-4 py-3.5 font-display text-xs font-semibold uppercase tracking-wider transition-colors ${
                  !activeSport
                    ? 'border-primary-dark bg-primary-dark text-white'
                    : 'border-borderline bg-white text-heading hover:border-primary hover:text-primary'
                }`}
              >
                All
              </Link>
              {CATEGORIES.map((c) => (
                <Link
                  key={c.sport}
                  to={`/shop/${c.sport}`}
                  className={`rounded-sm border px-4 py-3.5 font-display text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeSport === c.sport
                      ? 'border-primary-dark bg-primary-dark text-white'
                      : 'border-borderline bg-white text-heading hover:border-primary hover:text-primary'
                  }`}
                >
                  {c.label}
                </Link>
              ))}
            </div>

            {/* Search + selects */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="relative block">
                <span className="sr-only">Search products</span>
                <Search size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  value={q}
                  onChange={(e) => updateParams({ q: e.target.value })}
                  placeholder="Search products…"
                  className="w-full rounded-sm border border-borderline py-3 pl-10 pr-12 text-base text-heading outline-none placeholder:text-muted focus:border-primary"
                />
                {q && (
                  <button
                    type="button"
                    onClick={() => updateParams({ q: '' })}
                    aria-label="Clear search"
                    className="absolute right-1 top-1/2 -translate-y-1/2 rounded-sm p-3 text-muted hover:text-primary"
                  >
                    <X size={16} />
                  </button>
                )}
              </label>

              <label className="block">
                <span className="sr-only">Filter by category</span>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value)
                    // A new category can make the selected subcategory
                    // invalid — clear it so the list can't zero out.
                    updateParams({ subcategory: '' })
                  }}
                  className="w-full rounded-sm border border-borderline bg-white px-3 py-3 text-base text-heading outline-none focus:border-primary"
                >
                  <option value="all">All categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="sr-only">Filter by subcategory</span>
                <select
                  value={effectiveSubcategory}
                  onChange={(e) => updateParams({ subcategory: e.target.value })}
                  className="w-full rounded-sm border border-borderline bg-white px-3 py-3 text-base text-heading outline-none focus:border-primary"
                >
                  <option value="">All subcategories</option>
                  {subcategories.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="sr-only">Sort products</span>
                <select
                  value={sort}
                  onChange={(e) =>
                    updateParams({ sort: e.target.value === 'featured' ? '' : e.target.value })
                  }
                  className="w-full rounded-sm border border-borderline bg-white px-3 py-3 text-base text-heading outline-none focus:border-primary"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="newest">Sort: Newest</option>
                  <option value="alphabetical">Sort: Alphabetical (A–Z)</option>
                </select>
              </label>
            </div>

            {/* Type filter */}
            <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by type">
              <button
                type="button"
                onClick={() => updateParams({ customizable: '' })}
                aria-pressed={typeFilter === 'all'}
                className={`rounded-sm border px-4 py-3.5 font-display text-xs font-semibold uppercase tracking-wider transition-colors ${
                  typeFilter === 'all'
                    ? 'border-primary-dark bg-primary-dark text-white'
                    : 'border-borderline bg-white text-heading hover:border-primary hover:text-primary'
                }`}
              >
                All products
              </button>
              <button
                type="button"
                onClick={() => updateParams({ customizable: '1' })}
                aria-pressed={typeFilter === 'customizable'}
                className={`rounded-sm border px-4 py-3.5 font-display text-xs font-semibold uppercase tracking-wider transition-colors ${
                  typeFilter === 'customizable'
                    ? 'border-primary-dark bg-primary-dark text-white'
                    : 'border-borderline bg-white text-heading hover:border-primary hover:text-primary'
                }`}
              >
                Customizable only
              </button>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="ml-1 px-2 py-3 text-sm font-semibold text-primary hover:underline"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </motion.div>

          {/* Result count */}
          <p className="mt-8 text-sm text-bodytext" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
            {q ? ` matching “${q}”` : ''}
          </p>

          {/* Grid / empty state */}
          {filtered.length === 0 ? (
            <div className="mt-6 border border-borderline bg-brand-mist p-8 text-center sm:p-12">
              <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-heading">
                No products match your filters.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-bodytext">
                Try a different search term or clear the filters to see the full catalogue.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-sm bg-primary px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover"
                >
                  Clear Filters
                </button>
                <Link
                  to="/customizer"
                  className="font-display text-sm font-semibold uppercase tracking-wider text-primary hover:underline"
                >
                  Can&rsquo;t find it? Design a custom kit
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  className="h-full min-w-0"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(i, 7) * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default Shop
