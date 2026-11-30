import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { BUSINESS } from '../data/business.js'
import { MANUFACTURING_STEPS } from '../data/manufacturing.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function Manufacturing() {
  useDocumentTitle(
    'Manufacturing — From Design to Delivery | AR Sports Islamabad',
    'See how AR Sports Islamabad turns your design into a finished custom kit — design, sublimation printing, stitching and delivery. Custom sportswear since 2018.',
  )
  const whatsappUrl = buildWhatsAppUrl(
    'Hi AR Sports Islamabad! I would like to know more about how custom orders are made. Please share details.',
  )

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">
          Manufacturing
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-heading sm:text-4xl">
          From Design to Delivery
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-bodytext">
          How a custom AR Sports order moves from your first message to the finished kit in your hands.
        </p>
        <span className="mt-4 red-rule" aria-hidden="true" />
      </motion.div>

      {/* Vertical timeline */}
      <ol className="relative ml-5 mt-12 space-y-8 border-l-2 border-borderline pl-8 sm:pl-12">
        {MANUFACTURING_STEPS.map((step, i) => (
          <motion.li
            key={step.number}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="relative"
          >
            <span
              className="absolute -left-8 top-0 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-scrim text-white sm:-left-12"
              aria-hidden="true"
            >
              <step.icon size={18} />
            </span>
            <div className="rounded-md border border-borderline bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="font-display text-sm font-bold tracking-[0.25em] text-brand-red">
                Step {step.number}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold uppercase tracking-wide text-heading">
                {step.title}
              </h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-bodytext">{step.description}</p>
            </div>
          </motion.li>
        ))}
      </ol>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="cta-banner"
      >
        <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">
          Start your order today
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/80">
          Share your requirements and we will prepare your design and quotation.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary-inverse"
          >
            <MessageCircle size={16} /> WhatsApp Us — {BUSINESS.whatsappDisplay}
          </a>
          <Link
            to="/contact"
            className="btn-outline-light px-8"
          >
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

export default Manufacturing
