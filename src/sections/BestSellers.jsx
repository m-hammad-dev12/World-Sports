import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS } from '../data/products.js'

// Best Sellers — M1. The `isBestSeller` flag comes from the October
// catalogue (~/workspace/ar-sports-repo, read-only): only products whose
// name matches a premium-catalogue product EXACTLY and which carry
// `isBestSeller: true` there are flagged here (4 products). This is not
// a relabel of `featured`, and no best seller was invented — if the
// owner supplies real sales data, update the flag in products.js.
function BestSellers() {
  const bestSellers = PRODUCTS.filter((product) => product.isBestSeller)

  if (bestSellers.length === 0) return null

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading eyebrow="Shop" title="Best Sellers" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {bestSellers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>
      <div className="mt-10 text-center">
        <Link
          to="/shop"
          className="btn-dark"
        >
          View All Products
        </Link>
      </div>
    </section>
  )
}

export default BestSellers
