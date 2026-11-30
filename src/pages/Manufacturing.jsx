import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  MessageCircle,
  PackageCheck,
  PenTool,
} from 'lucide-react'
import { BUSINESS } from '../data/business.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

// Step descriptions restate the step itself only — no invented factory
// capabilities, certifications, capacity or turnaround claims.
const STEPS = [
  {
    n: '01',
    icon: MessageCircle,
    title: 'Share Your Requirements',
    text: 'Tell us what your team needs — sport, quantities, sizes and design ideas — on WhatsApp or at the store.',
  },
  {
    n: '02',
    icon: PenTool,
    title: 'Design and Quotation',
    text: 'We prepare your design and a quotation, and share both with you on WhatsApp for your review.',
  },
  {
    n: '03',
    icon: CheckCircle2,
    title: 'Sample Approval',
    text: 'Where a sample applies, you approve it before production goes ahead.',
  },
  {
    n: '04',
    icon: Factory,
    title: 'Production',
    text: 'Your kits are produced as per the approved design and the agreed order.',
  },
  {
    n: '05',
    icon: ClipboardCheck,
    title: 'Quality Inspection',
    text: 'Each order is checked before it is packed, so what you receive matches what was approved.',
  },
  {
    n: '06',
    icon: PackageCheck,
    title: 'Packaging and Delivery',
    text: 'Your order is packed and delivered as agreed on WhatsApp.',
  },
]

function Manufacturing() {
  useDocumentTitle('Manufacturing — From Design to Delivery | AR Sports Islamabad')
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
        <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-brand sm:text-4xl">
          From Design to Delivery
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600">
          How a custom AR Sports order moves from your first message to the finished kit in your hands.
        </p>
        <span className="mt-4 block h-0.5 w-12 bg-brand-red" aria-hidden="true" />
      </motion.div>

      {/* Vertical timeline */}
      <ol className="relative mt-12 space-y-8 border-l-2 border-neutral-200 pl-8 sm:pl-12">
        {STEPS.map((step, i) => (
          <motion.li
            key={step.n}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="relative"
          >
            <span
              className="absolute -left-8 top-0 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-brand text-white sm:-left-12"
              aria-hidden="true"
            >
              <step.icon size={18} />
            </span>
            <div className="border border-neutral-200 bg-white p-6">
              <p className="font-display text-sm font-bold tracking-[0.25em] text-brand-red">
                Step {step.n}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold uppercase tracking-wide text-brand">
                {step.title}
              </h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-neutral-600">{step.text}</p>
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
        className="mt-16 bg-brand px-6 py-12 text-center sm:px-12"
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
            className="inline-flex items-center gap-2 rounded-sm bg-brand-red px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-brand"
          >
            <MessageCircle size={16} /> WhatsApp Us — {BUSINESS.whatsappDisplay}
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm border border-white px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-brand"
          >
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

export default Manufacturing
