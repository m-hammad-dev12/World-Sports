import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { PRODUCTS } from '../data/products.js'
import { useShop } from '../store/ShopContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function Wishlist() {
  useDocumentTitle(
    'Your Wishlist | AR Sports Islamabad',
    'Your saved products at AR Sports Islamabad — keep the gear and custom kits you like and request a quote on WhatsApp when ready.',
  )
  const { wishlist } = useShop()
  const items = wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean)

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">
          Saved
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-heading sm:text-4xl">
          Your Wishlist
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-bodytext">
          {items.length > 0
            ? `${items.length} ${items.length === 1 ? 'product' : 'products'} saved for later.`
            : 'Products you save will appear here.'}
        </p>
        <span className="mt-4 red-rule" aria-hidden="true" />
      </motion.div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-md border border-borderline bg-brand-mist p-8 text-center sm:p-12">
          <Heart size={40} className="mx-auto text-brand-red" />
          <h2 className="mt-4 font-display text-2xl font-semibold uppercase tracking-wide text-heading">
            Your wishlist is empty.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-bodytext">
            Tap the heart on any product to save it here for later.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block rounded-sm bg-primary px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(i, 7) * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  )
}

export default Wishlist
