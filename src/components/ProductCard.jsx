import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Heart, Palette, Ruler, Shirt } from 'lucide-react'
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

  // Key info shown only from data that actually exists for this product.
  // Nothing is written here to fill a gap — no chip renders when the data
  // behind it is absent.
  const hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0
  const hasKeyInfo = product.customizable || hasSizes

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden border border-borderline bg-white transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-black/10">
      {/* Placeholder visual — clearly not a real product photo.
          Fixed 4/3 area; the icon zooms subtly on hover without distortion. */}
      <Link
        to={`/product/${product.id}`}
        className="relative flex aspect-[4/3] shrink-0 items-center justify-center overflow-hidden bg-brand-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
        aria-label={`View details for ${product.name}`}
      >
        <Shirt size={64} className="text-slate-400 transition-transform duration-500 ease-out group-hover:scale-110" strokeWidth={1.25} />
        <span className="absolute bottom-3 left-3 rounded-sm border border-borderline bg-white/90 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-heading">
          Product photo coming soon
        </span>
        <span className="absolute right-3 top-3 rounded-sm border border-brand-red bg-white/90 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-red">
          Price on Request
        </span>
        {/* Red accent line sweeps in on hover */}
        <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-0 bg-brand-red transition-all duration-300 ease-out group-hover:w-full" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {product.category}
          {product.subcategory ? ` · ${product.subcategory}` : ''}
        </p>
        <h3 className="mt-1.5 font-display text-lg font-semibold uppercase leading-snug tracking-wide text-heading">
          <Link to={`/product/${product.id}`} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-bodytext">
          {product.description}
        </p>
        {product.note && (
          <p className="mt-1.5 text-xs font-semibold text-bodytext">
            {product.note}
          </p>
        )}

        {hasKeyInfo && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Key product information">
            {product.customizable && (
              <li className="inline-flex items-center gap-1 rounded-sm border border-brand-red/40 bg-brand-mist px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-red">
                <Palette size={12} aria-hidden="true" /> Customizable
              </li>
            )}
            {hasSizes && (
              <li
                className="inline-flex items-center gap-1 rounded-sm border border-borderline bg-brand-mist px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-heading"
                title={`Available sizes: ${product.sizes.join(', ')}`}
              >
                <Ruler size={12} aria-hidden="true" /> Sizes available
              </li>
            )}
          </ul>
        )}

        {/* Bottom action area — pinned to the card bottom so every card
            in a row lines up, whatever the description length above. */}
        <div className="mt-auto pt-4">
          <div className="flex gap-2">
            <Link
              to={`/product/${product.id}`}
              className="flex-1 rounded-sm bg-primary px-3 py-3.5 text-center font-display text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              View Details
            </Link>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
              aria-pressed={saved}
              className={`rounded-sm border p-3.5 transition-colors ${
                saved
                  ? 'border-primary bg-primary text-white'
                  : 'border-borderline text-heading hover:border-primary hover:text-primary'
              }`}
            >
              <Heart size={17} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToQuote}
            className={`mt-2 flex w-full items-center justify-center gap-2 rounded-sm border py-3.5 font-display text-xs font-semibold uppercase tracking-wider transition-colors ${
              added
                ? 'border-primary bg-primary text-white'
                : 'border-primary-dark bg-white text-heading hover:bg-primary-dark hover:text-white'
            }`}
          >
            {added && <Check size={15} />}
            {added ? 'Added to Quote' : 'Add to Quote'}
          </button>

          {product.customizable && (
            <Link
              to={`/customizer?product=${product.id}`}
              className="mt-2.5 flex items-center justify-center gap-1.5 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
            >
              <Palette size={14} /> Customize this product
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
