import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, MapPin, MessageCircle, User } from 'lucide-react'
import { BUSINESS } from '../data/business.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${BUSINESS.maps.lat},${BUSINESS.maps.lng}`

function OwnerCard({ name }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
  return (
    <article className="card-service group text-center">
      {/* Monogram tile — real owner portraits do not exist; never a generated face. */}
      <div className="mx-auto flex h-28 w-28 items-center justify-center bg-scrim">
        <span className="font-display text-4xl font-bold uppercase tracking-wide text-white" aria-hidden="true">
          {initials}
        </span>
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted">
        Owner portrait coming soon
      </p>
      <h3 className="mt-2 font-display text-2xl font-semibold uppercase tracking-wide text-heading">
        {name}
      </h3>
      <p className="mt-1 text-sm text-bodytext">Owner, AR Sports Islamabad</p>
    </article>
  )
}

function About() {
  useDocumentTitle(
    'About Us | AR Sports Islamabad',
    'About AR Sports Islamabad — custom sportswear and teamwear in Islamabad and Rawalpindi since 2018, run by Riaz Hussain Khan and Adnan Wahab.',
  )
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">
          About Us
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-heading sm:text-4xl">
          About AR Sports
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-bodytext">
          Custom sportswear and teamwear, made for the game — from our store in Rawalpindi.
        </p>
        <span className="mt-4 red-rule" aria-hidden="true" />
      </motion.div>

      {/* Brand introduction */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mt-10 max-w-3xl"
      >
        {/* Official logo — shown bare, the same treatment as the header,
            footer and drawer: the white-background JPEG sits directly on
            the white surface, no border or padding box. */}
        <img
          src="/images/ar-sports-logo.jpg"
          alt="AR Sports Islamabad — official logo"
          width="1024"
          height="1024"
          className="mb-6 h-28 w-auto"
        />
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-heading sm:text-3xl">
          Our story
        </h2>
        <span className="mt-3 red-rule" aria-hidden="true" />
        <p className="mt-5 leading-relaxed text-bodytext">
          AR Sports Islamabad is a custom sportswear and teamwear business based in
          Rawalpindi, serving teams since 2018. We make custom kits with sublimation
          printing — your colours, your names, your logo — for clubs, academies,
          schools and organizations.
        </p>
        <p className="mt-4 leading-relaxed text-bodytext">
          {BUSINESS.tagline} That is the standard we work to: sportswear built for
          the players who wear it, quoted honestly on WhatsApp, and made for your team.
        </p>
      </motion.div>

      {/* What we do */}
      <div className="mt-14">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-heading sm:text-3xl">
          What we do
        </h2>
        <span className="mt-3 red-rule" aria-hidden="true" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: 'Custom Kits', text: 'Football, cricket, basketball and volleyball kits made for your team.' },
            { title: 'Sublimation Printing', text: 'Your team design printed onto sportswear.' },
            { title: 'Teamwear', text: 'Matching tracksuits and training wear for whole squads.' },
            { title: 'Bulk Orders', text: 'One quotation for your full team order, for clubs and organizations.' },
          ].map((item) => (
            <div key={item.title} className="card-service group">
              <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-heading">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-bodytext">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Owners */}
      <div className="mt-14">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-heading sm:text-3xl">
          Meet the owners
        </h2>
        <span className="mt-3 red-rule" aria-hidden="true" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
          {BUSINESS.owners.map((owner) => (
            <OwnerCard key={owner} name={owner} />
          ))}
        </div>
      </div>

      {/* Commitment */}
      <div className="mt-14">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-heading sm:text-3xl">
          Our commitment
        </h2>
        <span className="mt-3 red-rule" aria-hidden="true" />
        <ul className="mt-8 max-w-3xl space-y-3 text-bodytext">
          <li className="flex gap-3">
            <MessageCircle size={18} className="mt-1 shrink-0 text-brand-red" />
            <span>WhatsApp-first quotations — every price is confirmed with you on WhatsApp before you order.</span>
          </li>
          <li className="flex gap-3">
            <User size={18} className="mt-1 shrink-0 text-brand-red" />
            <span>Custom-made for your team — your colours, your names, your logo.</span>
          </li>
          <li className="flex gap-3">
            <MapPin size={18} className="mt-1 shrink-0 text-brand-red" />
            <span>Based in Rawalpindi — visit the store, see the range, and talk to us in person.</span>
          </li>
        </ul>
      </div>

      {/* Visit the store */}
      <div className="mt-14 rounded-md border border-borderline bg-brand-mist p-6 transition-shadow duration-300 hover:shadow-lg sm:p-8">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-heading sm:text-3xl">
          Visit the store
        </h2>
        <span className="mt-3 red-rule" aria-hidden="true" />
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="flex items-start gap-2 text-bodytext">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brand-red" />
              <span>{BUSINESS.address}</span>
            </p>
            <p className="mt-3 flex items-start gap-2 text-bodytext">
              <Clock size={18} className="mt-0.5 shrink-0 text-brand-red" />
              <span>{BUSINESS.hours}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-3 sm:justify-end">
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-dark gap-2 px-6 py-3"
            >
              <MapPin size={16} /> Get Directions
            </a>
            <Link
              to="/contact"
              className="btn-outline-dark gap-2 px-6 py-3"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
