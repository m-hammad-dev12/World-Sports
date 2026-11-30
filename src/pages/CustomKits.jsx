import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Layers,
  Package,
  Palette,
  Printer,
  Shirt,
  Tag,
  Trophy,
  Users,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

const SERVICES = [
  {
    icon: Printer,
    title: 'Custom Sublimation Printing',
    line: 'Your team design printed onto sportswear — share your artwork and we will quote on WhatsApp.',
    to: '/customizer',
  },
  {
    icon: Shirt,
    title: 'Custom Football Kits',
    line: 'Match football jerseys and shorts made for your club, with your colours and names.',
    to: '/customizer',
  },
  {
    icon: Trophy,
    title: 'Custom Cricket Kits',
    line: 'Cricket shirts and full club kits made for your team, in your colours.',
    to: '/customizer',
  },
  {
    icon: Users,
    title: 'Basketball Uniforms',
    line: 'Basketball uniforms made to order for your team — design and quote on WhatsApp.',
    to: '/customizer',
  },
  {
    icon: Layers,
    title: 'Volleyball Uniforms',
    line: 'Volleyball uniforms made to order for your team — design and quote on WhatsApp.',
    to: '/customizer',
  },
  {
    icon: Package,
    title: 'Team Tracksuits',
    line: 'Matching team tracksuits for squads travelling and training together.',
    to: '/customizer',
  },
  {
    icon: Palette,
    title: 'Custom Logos',
    line: 'Your club or team logo added to kits and sportswear — send your logo file with your enquiry.',
    to: '/customizer',
  },
  {
    icon: Tag,
    title: 'Sportswear Branding',
    line: 'Team names, player names and sponsor-style branding on your sportswear.',
    to: '/customizer',
  },
  {
    icon: Users,
    title: 'Bulk Team Orders',
    line: 'Matching kits for whole squads, clubs and academies — one quotation for the full order.',
    to: '/teamwear',
  },
]

const STEPS = [
  { n: '1', title: 'Share your requirements', text: 'Tell us your sport, quantities, sizes and design ideas on WhatsApp.' },
  { n: '2', title: 'Design & quotation on WhatsApp', text: 'We prepare your design and a quotation, and share both with you on WhatsApp.' },
  { n: '3', title: 'Sample approval where applicable', text: 'Where a sample applies, you approve it before production goes ahead.' },
  { n: '4', title: 'Production & delivery', text: 'Your kits are produced and delivered as agreed on WhatsApp.' },
]

function CustomKits() {
  useDocumentTitle('Custom Kits | AR Sports Islamabad')
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">
          Custom Kits
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-brand sm:text-4xl">
          Customize Your Team Identity
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600">
          Custom sportswear made for your team — your colours, your names, your logo. Every order is quoted on WhatsApp.
        </p>
        <span className="mt-4 block h-0.5 w-12 bg-brand-red" aria-hidden="true" />
      </motion.div>

      {/* 9 service cards */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: Math.min(i, 8) * 0.05 }}
            className="flex flex-col border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-black/10"
          >
            <span className="flex h-12 w-12 items-center justify-center bg-brand text-white">
              <service.icon size={22} />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold uppercase tracking-wide text-brand">
              {service.title}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
              {service.line}
            </p>
            <Link
              to={service.to}
              className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-brand-red hover:underline"
            >
              Start your order <ArrowRight size={14} />
            </Link>
          </motion.article>
        ))}
      </div>

      {/* 4-step strip */}
      <div className="mt-16">
        <SectionHeading
          eyebrow="How it works"
          title="How custom ordering works"
          align="center"
        />
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li
              key={step.n}
              className="relative border border-neutral-200 bg-neutral-50 p-6"
            >
              <span className="font-display text-4xl font-bold text-brand-red">
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold uppercase tracking-wide text-brand">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* CTA banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mt-16 bg-brand px-6 py-12 text-center sm:px-12"
      >
        <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">
          Ready to design your team kit?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/80">
          Open the customizer, share your requirements, and get your quotation on WhatsApp.
        </p>
        <Link
          to="/customizer"
          className="mt-8 inline-flex items-center gap-2 rounded-sm bg-brand-red px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-brand"
        >
          Design your kit <ArrowRight size={16} />
        </Link>
      </motion.div>
    </section>
  )
}

export default CustomKits
