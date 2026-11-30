import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Palette, Send, Shirt } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

const STEPS = [
  {
    number: '1',
    title: 'Choose your sport',
    description: 'Pick football, cricket, basketball, volleyball or baseball.',
    icon: Shirt,
  },
  {
    number: '2',
    title: 'Design it your way',
    description: 'Templates, colours, names, numbers and your logos in the kit designer.',
    icon: Palette,
  },
  {
    number: '3',
    title: 'Request your quote',
    description: 'Send the design on WhatsApp and get your quotation.',
    icon: Send,
  },
]

function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Kit Designer"
        title="Design Your Kit in Three Steps"
        align="center"
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
      >
        {STEPS.map((step) => {
          const Icon = step.icon
          return (
            <Link
              key={step.number}
              to="/customizer"
              className="group relative flex flex-col border border-neutral-200 bg-white p-7 transition-shadow hover:shadow-lg hover:shadow-black/10"
              aria-label={`Step ${step.number}: ${step.title} — open the kit designer`}
            >
              <span className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center bg-brand text-white transition-colors group-hover:bg-brand-red">
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <span className="font-display text-5xl font-bold text-neutral-200 transition-colors group-hover:text-brand-red/25">
                  {step.number}
                </span>
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold uppercase tracking-wide text-brand">
                {step.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                {step.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-brand-red">
                Start designing
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          )
        })}
      </motion.div>
    </section>
  )
}

export default HowItWorks
