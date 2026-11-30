import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

const COLLECTIONS = [
  {
    title: 'Football Performance Collection',
    link: '/shop/football',
    image: '/images/collection-football-performance.jpg',
    featured: true,
  },
  {
    title: 'Cricket Teamwear Collection',
    link: '/shop/cricket',
    image: '/images/collection-cricket-teamwear.jpg',
    featured: false,
  },
  {
    title: 'Basketball Uniform Collection',
    link: '/customizer?sport=basketball',
    image: '/images/collection-basketball-uniform.jpg',
    featured: false,
  },
  {
    title: 'Custom Sublimation Collection',
    link: '/customizer',
    image: '/images/collection-custom-sublimation.jpg',
    featured: false,
  },
  {
    title: 'Training Wear Collection',
    link: '/custom-kits',
    image: '/images/collection-training-wear.jpg',
    featured: false,
  },
  {
    title: 'Tracksuits Collection',
    link: '/custom-kits',
    image: '/images/collection-tracksuits.jpg',
    featured: false,
  },
]

function FeaturedCollections() {
  return (
    <section className="bg-[#f5f5f5]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading eyebrow="Collections" title="Featured Collections" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {COLLECTIONS.map((collection) => (
            <Link
              key={collection.title}
              to={collection.link}
              className={`group relative block overflow-hidden bg-brand ${
                collection.featured ? 'sm:col-span-2 lg:row-span-1' : ''
              }`}
              aria-label={`View ${collection.title}`}
            >
              <img
                src={collection.image}
                alt={collection.title}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  collection.featured ? 'aspect-[16/9] sm:aspect-[16/8]' : 'aspect-[16/9]'
                }`}
              />
              <div
                className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/55"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white sm:text-3xl">
                  {collection.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-2 rounded-sm bg-brand-red px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-white transition-colors group-hover:bg-[#93101f]">
                  View Collection
                  <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedCollections
