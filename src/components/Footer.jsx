import { Link } from 'react-router-dom'
import { Clock, MapPin, MessageCircle } from 'lucide-react'
import { BUSINESS } from '../data/business.js'
import { CATEGORIES } from '../data/products.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'
import SocialLinks from './SocialLinks.jsx'

// Product categories — the real CATEGORIES from the catalogue, so the
// footer never drifts from the shop.
const CATEGORY_LINKS = CATEGORIES.map((category) => ({
  label: category.label,
  to: `/shop/${category.sport}`,
}))

const SHOP_LINKS = [
  { label: 'Shop All Products', to: '/shop' },
  { label: 'Custom Kits', to: '/custom-kits' },
  { label: 'Teamwear', to: '/teamwear' },
  { label: 'Customizer', to: '/customizer' },
]

const COMPANY_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Manufacturing', to: '/manufacturing' },
  { label: 'Contact', to: '/contact' },
]

function Footer() {
  const directionsUrl = `https://www.google.com/maps?q=${BUSINESS.maps.lat},${BUSINESS.maps.lng}`

  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:pb-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand — official logo in a white rounded chip on the black
              footer (white-background JPEG; no transparency claimed). */}
          <div>
            <Link to="/" className="inline-block" aria-label="AR Sports — home">
              <span className="inline-flex items-center rounded-md bg-white p-2 shadow-md shadow-black/40">
                <img
                  src="/images/ar-sports-logo.jpg"
                  alt="AR Sports Islamabad"
                  className="h-20 w-auto"
                />
              </span>
            </Link>
            <p className="mt-3 font-display text-sm font-semibold uppercase tracking-widest text-brand-red">
              {BUSINESS.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Custom sportswear &amp; teamwear from Rawalpindi — {BUSINESS.established.toLowerCase()}.
            </p>
            <SocialLinks variant="dark" className="mt-5" />
          </div>

          {/* Categories — real catalogue categories */}
          <nav aria-label="Product categories">
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Categories
            </p>
            <span className="mt-2 block h-0.5 w-8 bg-brand-red" aria-hidden="true" />
            <ul className="mt-4 space-y-2.5">
              {CATEGORY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="inline-block py-2 text-sm text-white/70 transition-all hover:translate-x-0.5 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Shop */}
          <nav aria-label="Shop">
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Shop
            </p>
            <span className="mt-2 block h-0.5 w-8 bg-brand-red" aria-hidden="true" />
            <ul className="mt-4 space-y-2.5">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="inline-block py-2 text-sm text-white/70 transition-all hover:translate-x-0.5 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Company
            </p>
            <span className="mt-2 block h-0.5 w-8 bg-brand-red" aria-hidden="true" />
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="inline-block py-2 text-sm text-white/70 transition-all hover:translate-x-0.5 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Contact
            </p>
            <span className="mt-2 block h-0.5 w-8 bg-brand-red" aria-hidden="true" />
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>
                <a
                  href={buildWhatsAppUrl(
                    'Hi AR Sports Islamabad! I have a question about your sportswear.',
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <MessageCircle size={17} className="mt-0.5 shrink-0 text-brand-red" />
                  <span>
                    WhatsApp
                    <span className="block text-white">{BUSINESS.whatsappDisplay}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={17} className="mt-0.5 shrink-0 text-brand-red" />
                <span>
                  {BUSINESS.address}
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block py-2 font-semibold text-white underline decoration-brand-red underline-offset-4 transition-colors hover:text-brand-red"
                  >
                    Get Directions
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={17} className="mt-0.5 shrink-0 text-brand-red" />
                <span>{BUSINESS.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© AR Sports Islamabad. All Rights Reserved.</p>
          <p>Price on Request — quotations via WhatsApp</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
