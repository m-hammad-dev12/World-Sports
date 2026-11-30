import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  ClipboardList,
  Heart,
  Menu,
  Search,
  X,
} from 'lucide-react'
import { PRODUCTS, productMatches } from '../data/products.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'
import { useShop } from '../store/ShopContext.jsx'
import MegaMenu from './MegaMenu.jsx'
import MobileDrawer from './MobileDrawer.jsx'

// Primary top nav — the brief's six items. Teamwear and Manufacturing
// left the top nav but stay reachable via the mega menu "More" strip,
// the mobile drawer, and the footer.
const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/custom-kits', label: 'Custom Kits' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

const QUOTE_MESSAGE =
  "Hi AR Sports Islamabad! I'd like a quote for custom sportswear / teamwear. Please share the details."

function Header() {
  const { wishlist, quoteCart } = useShop()
  const location = useLocation()
  const navigate = useNavigate()

  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  const navRef = useRef(null)
  const searchInputRef = useRef(null)

  // Solid white + shadow + slight shrink once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mega menu on route change.
  useEffect(() => {
    setMegaOpen(false)
    setSearchOpen(false)
    setQuery('')
  }, [location.pathname, location.search])

  // Close the mega menu on Escape / outside click.
  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMegaOpen(false)
    }
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setMegaOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [megaOpen])

  // Focus the search input when the overlay opens; Escape closes it.
  useEffect(() => {
    if (!searchOpen) return
    searchInputRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') setSearchOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [searchOpen])

  const results = useMemo(() => {
    const q = query.trim()
    if (!q) return []
    return PRODUCTS.filter((p) => productMatches(p, q)).slice(0, 8)
  }, [query])

  const submitSearch = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    navigate(`/shop?q=${encodeURIComponent(q)}`)
    setSearchOpen(false)
  }

  const categoriesActive =
    location.pathname.startsWith('/shop') ||
    location.pathname.startsWith('/product')

  const linkClass = ({ isActive }) =>
    `text-sm font-medium uppercase tracking-wide transition-colors hover:text-primary ${
      isActive
        ? 'text-primary underline decoration-primary decoration-2 underline-offset-8'
        : 'text-heading'
    }`

  return (
    <header
      className={`sticky top-0 z-50 border-b border-borderline bg-white text-heading transition-shadow ${
        scrolled ? 'shadow-lg' : ''
      }`}
      onMouseLeave={() => setMegaOpen(false)}
      // Close the mega menu when keyboard focus leaves the header
      // (m11): tabbing out of the nav/mega-menu region closes it,
      // alongside the existing Escape / outside-click / route-change
      // behaviour. Focus moving within the header (nav links, mega-menu
      // links, search) keeps it open.
      onFocusOut={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setMegaOpen(false)
      }}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        {/* Official logo — the header is white, so the white-background
            JPEG sits directly on it, no chip needed. */}
        <Link
          to="/"
          className="shrink-0"
          aria-label="AR Sports — home"
        >
          <img
            src="/images/ar-sports-logo.jpg"
            alt="AR Sports Islamabad"
            width="1024"
            height="1024"
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop nav */}
        <nav
          ref={navRef}
          className="hidden items-center gap-6 lg:flex"
          aria-label="Main navigation"
        >
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/shop" className={linkClass}>
            Shop
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-haspopup="true"
              onClick={() => setMegaOpen((v) => !v)}
              className={`flex items-center gap-1 text-sm font-medium uppercase tracking-wide transition-colors hover:text-primary ${
                categoriesActive ? 'text-primary' : 'text-heading'
              }`}
            >
              Categories
              <ChevronDown
                size={15}
                className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {NAV_LINKS.slice(2).map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search products"
            onClick={() => setSearchOpen((v) => !v)}
            className="rounded-full p-3 transition-colors hover:bg-brand-mist hover:text-primary"
          >
            <Search size={20} />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${wishlist.length} saved`}
            className="relative rounded-full p-3 transition-colors hover:bg-brand-mist hover:text-primary"
          >
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-red px-1 text-[11px] font-bold leading-none text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            to="/quote-cart"
            aria-label={`Quote cart, ${quoteCart.length} items`}
            className="relative rounded-full p-3 transition-colors hover:bg-brand-mist hover:text-primary"
          >
            <ClipboardList size={20} />
            {quoteCart.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-red px-1 text-[11px] font-bold leading-none text-white">
                {quoteCart.length}
              </span>
            )}
          </Link>

          <a
            href={buildWhatsAppUrl(QUOTE_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary ml-1 hidden px-4 py-2 sm:inline-block"
          >
            Get a Quote
          </a>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
            className="rounded-full p-3 transition-colors hover:bg-brand-mist lg:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Mega menu (desktop) */}
      <AnimatePresence>
        {megaOpen && (
          <div className="hidden lg:block">
            <MegaMenu />
          </div>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full border-t border-borderline bg-white shadow-lg"
          >
            <div className="mx-auto max-w-7xl px-4 py-5">
              <form onSubmit={submitSearch} role="search">
                <div className="flex items-center gap-3 border-b border-borderline pb-3">
                  <Search size={20} className="shrink-0 text-primary" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search jerseys, bats, rackets, kits…"
                    aria-label="Search products"
                    className="w-full bg-transparent text-base text-heading placeholder:text-muted focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Close search"
                    onClick={() => setSearchOpen(false)}
                    className="shrink-0 rounded-full p-3 transition-colors hover:bg-brand-mist"
                  >
                    <X size={20} />
                  </button>
                </div>
              </form>

              {query.trim() && (
                <div className="pt-3">
                  {results.length > 0 ? (
                    <ul>
                      {results.map((product) => (
                        <li key={product.id}>
                          <Link
                            to={`/product/${product.id}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center justify-between gap-4 rounded-sm px-2 py-2.5 transition-colors hover:bg-brand-mist"
                          >
                            <span>
                              <span className="block text-sm font-medium text-heading">
                                {product.name}
                              </span>
                              <span className="block text-xs text-muted">
                                {product.category}
                                {product.subcategory ? ` · ${product.subcategory}` : ''}
                              </span>
                            </span>
                            <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-brand-red">
                              Price on Request
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-2 py-3 text-sm text-bodytext">
                      No products match &ldquo;{query.trim()}&rdquo;.
                    </p>
                  )}
                  <p className="mt-2 px-2 text-xs text-muted">
                    Press Enter to search the full shop for &ldquo;{query.trim()}&rdquo;.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  )
}

export default Header
