import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Layers,
  Package,
  PenTool,
  Printer,
  Shirt,
  Tag,
  Trophy,
  Users,
  Volleyball,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

const SERVICES = [
  {
    title: 'Custom Sublimation Printing',
    description: 'Full-colour sublimation printing on teamwear.',
    icon: Printer,
    link: '/customizer',
  },
  {
    title: 'Custom Football Kits',
    description: 'Match jerseys and shorts made for your club.',
    icon: Shirt,
    link: '/customizer',
  },
  {
    title: 'Custom Cricket Kits',
    description: 'Sublimation shirts, trousers and complete club kits.',
    icon: Trophy,
    link: '/customizer',
  },
  {
    title: 'Basketball Uniforms',
    description: 'Custom uniforms designed for your squad.',
    icon: Users,
    link: '/customizer',
  },
  {
    title: 'Volleyball Uniforms',
    description: 'Custom teamwear for your volleyball squad.',
    icon: Volleyball,
    link: '/customizer',
  },
  {
    title: 'Team Tracksuits',
    description: 'Matching tracksuits for the whole team.',
    icon: Layers,
    link: '/customizer',
  },
  {
    title: 'Custom Logos',
    description: 'Your club crest and logos on your kit.',
    icon: PenTool,
    link: '/customizer',
  },
  {
    title: 'Sportswear Branding',
    description: 'Names, numbers and branding on your teamwear.',
    icon: Tag,
    link: '/customizer',
  },
  {
    title: 'Bulk Team Orders',
    description: 'Team orders for clubs and organizations.',
    icon: Package,
    link: '/teamwear',
  },
]

function CustomSportswear() {
  return (
    <section className="bg-[#f5f5f5]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Custom Sportswear"
          title="Customize Your Team Identity"
          description="Your colours, your crest, your identity — custom sportswear made for your team."
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.title}
                to={service.link}
                className="group flex flex-col border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-black/10"
                aria-label={`${service.title} — open the kit designer`}
              >
                <span className="flex h-12 w-12 items-center justify-center bg-brand text-white transition-colors group-hover:bg-brand-red">
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold uppercase tracking-wide text-brand">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-brand-red">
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
