import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  ClipboardList,
  Heart,
  MessageCircle,
  X,
} from 'lucide-react'
import { MORE_LINKS, SPORTSWEAR_GROUPS } from '../data/navigation.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'
import { useShop } from '../store/ShopContext.jsx'
import SocialLinks from './SocialLinks.jsx'

// Mirrors the desktop top nav (Home, Shop, Categories, Custom Kits,
// About Us, Contact). Teamwear and Manufacturing live in MORE_LINKS
// below so they stay reachable without crowding the nav.
const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/custom-kits', label: 'Custom Kits' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

function MobileDrawer({ open, onClose }) {
  const { wishlist, quoteCart } = useShop()
  const [expanded, setExpanded] = useState(null)
  const panelRef = useRef(null)
  const closeBtnRef = useRef(null)

  // While open: lock body scroll, move focus into the drawer, trap Tab
  // inside it, and close on Escape. On close, restore scroll and return
  // focus to the header hamburger that opened the drawer. Whenever the
  // drawer closes, any expanded mega-menu group is reset so it doesn't
  // reopen stale.
  useEffect(() => {
    if (!open) {
      setExpanded(null)
      return
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const previouslyFocused = document.activeElement
    // Focus the close button once the panel is mounted.
    closeBtnRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusables = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      const trigger = document.querySelector('button[aria-label="Open menu"]')
      if (trigger instanceof HTMLElement) {
        trigger.focus()
      } else if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus()
      }
    }
  }, [open, onClose])

  const toggleGroup = (label) =>
    setExpanded((current) => (current === label ? null : label))

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/70 lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
            ref={panelRef}
            className="fixed inset-y-0 right-0 z-50 flex w-[85vw] max-w-sm flex-col bg-brand text-white shadow-2xl shadow-black/60 lg:hidden"
            role="dialog"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <Link
                to="/"
                onClick={onClose}
                aria-label="AR Sports — home"
                className="shrink-0"
              >
                <span className="inline-flex items-center rounded-md bg-white px-2 py-1 shadow-md shadow-black/40">
                  <img
                    src="/images/ar-sports-logo.jpg"
                    alt="AR Sports Islamabad"
                    className="h-10 w-auto"
                  />
                </span>
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className="rounded-full p-3 transition-colors hover:bg-white/10"
              >
                <X size={22} />
              </button>
            </div>

            <nav
              className="flex-1 overflow-y-auto px-5 py-4"
              aria-label="Mobile navigation"
            >
              <Link
                to="/"
                onClick={onClose}
                className="block py-2.5 font-display text-lg font-medium uppercase tracking-wide hover:text-brand-red"
              >
                Home
              </Link>

              <Link
                to="/shop"
                onClick={onClose}
                className="block py-2.5 font-display text-lg font-medium uppercase tracking-wide hover:text-brand-red"
              >
                Shop
              </Link>

              {/* Expandable Categories groups */}
              <div className="border-y border-white/10 py-1">
                <p className="pt-2 text-xs font-semibold uppercase tracking-widest text-brand-red">
                  Categories
                </p>
                {SPORTSWEAR_GROUPS.map((group) => {
                  const isOpen = expanded === group.label
                  return (
                    <div key={group.label}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleGroup(group.label)}
                        className="flex w-full items-center justify-between py-2.5 font-display text-lg font-medium uppercase tracking-wide hover:text-brand-red"
                      >
                        {group.label}
                        <ChevronDown
                          size={18}
                          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            {group.links.map((link) => (
                              <li key={link.label}>
                                <Link
                                  to={link.to}
                                  onClick={onClose}
                                  className="block py-3 pl-3 text-sm text-white/75 hover:text-white"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>

              {NAV_LINKS.slice(2).map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={onClose}
                  className="block py-2.5 font-display text-lg font-medium uppercase tracking-wide hover:text-brand-red"
                >
                  {link.label}
                </Link>
              ))}

              {/* More — Teamwear & Manufacturing, off the top nav */}
              <div className="border-t border-white/10 pt-1">
                <p className="pt-2 text-xs font-semibold uppercase tracking-widest text-brand-red">
                  More
                </p>
                {MORE_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={onClose}
                    className="block py-2.5 font-display text-lg font-medium uppercase tracking-wide hover:text-brand-red"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                <Link
                  to="/wishlist"
                  onClick={onClose}
                  className="flex items-center justify-between py-3 text-sm font-medium hover:text-brand-red"
                >
                  <span className="flex items-center gap-2">
                    <Heart size={18} /> Wishlist
                  </span>
                  {wishlist.length > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-red px-1.5 text-[11px] font-bold">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
                <Link
                  to="/quote-cart"
                  onClick={onClose}
                  className="flex items-center justify-between py-3 text-sm font-medium hover:text-brand-red"
                >
                  <span className="flex items-center gap-2">
                    <ClipboardList size={18} /> Quote Cart
                  </span>
                  {quoteCart.length > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-red px-1.5 text-[11px] font-bold">
                      {quoteCart.length}
                    </span>
                  )}
                </Link>
              </div>
            </nav>

            <div className="border-t border-white/10 px-5 py-4">
              <a
                href={buildWhatsAppUrl(
                  "Hi AR Sports Islamabad! I'd like a quote for custom sportswear / teamwear. Please share the details.",
                )}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
                className="btn-red w-full py-3"
              >
                Get a Quote
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hi AR Sports Islamabad! I have a question about your sportswear.',
                )}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
                className="mt-2 flex items-center justify-center gap-2 rounded-sm border border-white/25 py-3 text-center font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-brand-red hover:text-brand-red"
              >
                <MessageCircle size={17} /> WhatsApp Us
              </a>
              <SocialLinks variant="dark" className="mt-4 justify-center" />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

export default MobileDrawer
