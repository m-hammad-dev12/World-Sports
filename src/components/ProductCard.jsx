import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Heart, Palette, Shirt } from 'lucide-react'
import { useShop } from '../store/ShopContext.jsx'

function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToQuoteCart } = useShop()
  const [added, setAdded] = useState(false)
  const timerRef = useRef(null)

  const saved = wishlist.includes(product.id)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleAddToQuote = () => {
    addToQuoteCart(product.id)
    setAdded(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setAdded(false), 1800)
  }

  return (
    <article className="group flex flex-col overflow-hidden border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg hover:shadow-black/10">
      {/* Placeholder visual — clearly not a real product photo */}
      <Link
        to={`/product/${product.id}`}
        className="relative flex aspect-[4/3] items-center justify-center bg-brand"
        aria-label={`View details for ${product.name}`}
      >
        <Shirt size={64} className="text-white/25 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.25} />
        <span className="absolute bottom-3 left-3 rounded-sm bg-black/70 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/90">
          Product photo coming soon
        </span>
        <span className="absolute right-3 top-3 rounded-sm border border-brand-red bg-black/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-red">
          Price on Request
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
          {product.category}
          {product.subcategory ? ` · ${product.subcategory}` : ''}
        </p>
        <h3 className="mt-1.5 font-display text-lg font-semibold uppercase leading-snug tracking-wide text-brand">
          <Link to={`/product/${product.id}`} className="hover:text-brand-red">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-neutral-600">
          {product.description}
        </p>
        {product.note && (
          <p className="mt-1.5 text-xs font-semibold text-brand">
            {product.note}
          </p>
        )}

        <div className="mt-4 flex flex-1 items-end gap-2">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 rounded-sm bg-brand px-3 py-2.5 text-center font-display text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-red"
          >
            View Details
          </Link>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={saved}
            className={`rounded-sm border p-2.5 transition-colors ${
              saved
                ? 'border-brand-red bg-brand-red text-white'
                : 'border-neutral-300 text-brand hover:border-brand-red hover:text-brand-red'
            }`}
          >
            <Heart size={17} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToQuote}
          className={`mt-2 flex items-center justify-center gap-2 rounded-sm border py-2.5 font-display text-xs font-semibold uppercase tracking-wider transition-colors ${
            added
              ? 'border-brand-red bg-brand-red text-white'
              : 'border-brand bg-white text-brand hover:bg-brand hover:text-white'
          }`}
        >
          {added && <Check size={15} />}
          {added ? 'Added to Quote' : 'Add to Quote'}
        </button>

        {product.customizable && (
          <Link
            to={`/customizer?product=${product.id}`}
            className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-xs font-semibold uppercase tracking-wider text-brand-red hover:underline"
          >
            <Palette size={14} /> Customize this product
          </Link>
        )}
      </div>
    </article>
  )
}

export default ProductCard
