import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'

const STEPS = [
  {
    number: '01',
    title: 'Share Your Requirements',
    description: 'Tell us your sport, quantity, sizes and design preferences.',
  },
  {
    number: '02',
    title: 'Design and Quotation',
    description: 'We discuss design specifications and quotation with you on WhatsApp.',
  },
  {
    number: '03',
    title: 'Sample Approval',
    description: 'Sample approval where applicable.',
  },
  {
    number: '04',
    title: 'Production',
    description: 'Custom sportswear production according to approved requirements.',
  },
  {
    number: '05',
    title: 'Quality Inspection',
    description: 'Quality checking before dispatch.',
  },
  {
    number: '06',
    title: 'Packaging and Delivery',
    description: 'Your completed order prepared and delivered.',
  },
]

function Manufacturing() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading eyebrow="How We Work" title="From Design to Delivery" />
        <Link
          to="/manufacturing"
          className="shrink-0 inline-block py-2 font-display text-sm font-semibold uppercase tracking-wider text-brand-red hover:underline"
        >
          Learn more
        </Link>
      </div>

      <motion.ol
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5"
      >
        {/* Connecting line on desktop */}
        <span
          className="absolute left-0 right-0 top-6 hidden h-0.5 bg-neutral-200 lg:block"
          aria-hidden="true"
        />
        {STEPS.map((step) => (
          <li key={step.number} className="group relative flex gap-4 lg:flex-col lg:gap-0">
            <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand font-display text-sm font-bold tracking-wider text-white transition-colors duration-300 group-hover:bg-brand-red">
              {step.number}
            </span>
            <div className="lg:mt-4">
              <h3 className="font-display text-lg font-semibold uppercase leading-snug tracking-wide text-brand">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </motion.ol>
    </section>
  )
}

export default Manufacturing
