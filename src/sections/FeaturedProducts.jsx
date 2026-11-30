import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS } from '../data/products.js'

function FeaturedProducts() {
  const featured = PRODUCTS.filter((product) => product.featured).slice(0, 8)

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading eyebrow="Shop" title="Featured Products" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>
      <div className="mt-10 text-center">
        <Link
          to="/shop"
          className="inline-flex items-center justify-center rounded-sm bg-brand px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-red"
        >
          View All Products
        </Link>
      </div>
    </section>
  )
}

export default FeaturedProducts
