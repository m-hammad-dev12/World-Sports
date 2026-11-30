import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { SERVICES } from '../data/services.js'

function CustomSportswear() {
  return (
    <section className="bg-brand-mist">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Custom Sportswear"
          title="Customize Your Team Identity"
          description="Your colours, your crest, your identity — custom sportswear made for your team."
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.title}
                to={service.link}
                className="card-service group"
                aria-label={`${service.title} — open the kit designer`}
              >
                <span className="icon-tile">
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold uppercase tracking-wide text-heading">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-bodytext">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-primary">
                  Enquire
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default CustomSportswear
