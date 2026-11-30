import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Palette } from 'lucide-react'
import { MORE_LINKS, SPORTSWEAR_GROUPS } from '../data/navigation.js'

function MegaMenu() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="absolute inset-x-0 top-full border-t border-borderline bg-white shadow-lg"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-4 gap-8 px-4 py-8 lg:grid-cols-5">
        {SPORTSWEAR_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
              {group.label}
            </p>
            <ul className="mt-4 space-y-2.5">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="inline-block py-3 text-sm text-bodytext transition-colors hover:text-heading"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Featured panel — Design your kit */}
        <Link
          to="/customizer"
          className="group relative flex flex-col justify-end overflow-hidden border border-borderline bg-brand-mist p-5 transition-colors hover:border-primary"
        >
          <span className="absolute inset-x-0 top-0 h-0.5 bg-brand-red" aria-hidden="true" />
          <Palette size={28} className="text-primary" />
          <p className="mt-4 font-display text-xl font-semibold uppercase leading-tight tracking-wide text-heading">
            Design your kit
          </p>
          <p className="mt-1 text-sm text-bodytext">
            Build your team&apos;s custom sportswear — colours, names and numbers.
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Start designing
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </Link>
      </div>

      {/* More — pages that left the top nav but stay reachable */}
      <div className="border-t border-borderline">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4">
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-primary">
            More
          </p>
          {MORE_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="inline-block py-3 text-sm text-bodytext transition-colors hover:text-heading"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 py-3 text-sm font-semibold text-heading transition-colors hover:text-primary"
          >
            Shop All Products
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default MegaMenu
