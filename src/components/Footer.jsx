import { Link } from 'react-router-dom'
import { Clock, MapPin, MessageCircle } from 'lucide-react'
import { BUSINESS } from '../data/business.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'

const SPORTSWEAR_LINKS = [
  { label: 'Football', to: '/shop/football' },
  { label: 'Cricket', to: '/shop/cricket' },
  { label: 'Badminton', to: '/shop/badminton' },
  { label: 'Custom Kits', to: '/custom-kits' },
  { label: 'Tracksuits', to: '/custom-kits' },
]

const COMPANY_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Manufacturing', to: '/manufacturing' },
  { label: 'Teamwear', to: '/teamwear' },
  { label: 'Contact', to: '/contact' },
  { label: 'Customizer', to: '/customizer' },
]

// lucide-react no longer ships brand icons, so all four socials use
// compact styled text labels (no fake brand icons).
const SOCIALS = [
  { label: 'Instagram', href: BUSINESS.socials.instagram },
  { label: 'TikTok', href: BUSINESS.socials.tiktok },
  { label: 'Threads', href: BUSINESS.socials.threads },
  { label: 'X', href: BUSINESS.socials.x },
]

function Footer() {
  const directionsUrl = `https://www.google.com/maps?q=${BUSINESS.maps.lat},${BUSINESS.maps.lng}`

  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="font-display text-2xl font-bold tracking-wide"
            >
              AR <span className="text-brand-red">SPORTS</span>
            </Link>
            <p className="mt-3 font-display text-sm font-semibold uppercase tracking-widest text-brand-red">
              {BUSINESS.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Custom sportswear &amp; teamwear from Rawalpindi — {BUSINESS.established.toLowerCase()}.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`AR Sports on ${social.label}`}
                  className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/70 transition-colors hover:border-brand-red hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Sportswear */}
          <nav aria-label="Sportswear">
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Sportswear
            </p>
            <span className="mt-2 block h-0.5 w-8 bg-brand-red" aria-hidden="true" />
            <ul className="mt-4 space-y-2.5">
              {SPORTSWEAR_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/70 transition-colors hover:text-white"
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
                    className="text-sm text-white/70 transition-colors hover:text-white"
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
                  Jmal Plaza, Shop #3, High Court Road, Near Car Chowk, Rawalpindi
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block font-semibold text-white underline decoration-brand-red underline-offset-4 transition-colors hover:text-brand-red"
                  >
                    Get Directions
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={17} className="mt-0.5 shrink-0 text-brand-red" />
                <span>Mon–Sat 10:00 AM–10:00 PM</span>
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
