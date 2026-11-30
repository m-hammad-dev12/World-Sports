import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, MessageCircle, Minus, Palette, Plus, Shirt, X } from 'lucide-react'
import { PRODUCTS } from '../data/products.js'
import { useShop } from '../store/ShopContext.jsx'
import { buildWhatsAppUrl, productQuoteMessage } from '../utils/whatsapp.js'
import ProductCard from '../components/ProductCard.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function ProductDetails() {
  const { id } = useParams()
  const product = PRODUCTS.find((p) => p.id === id)
  const { addToQuoteCart } = useShop()
  useDocumentTitle(
    product ? `${product.name} | AR Sports Islamabad` : 'Product Not Found | AR Sports Islamabad',
  )

  const [activePhoto, setActivePhoto] = useState(0)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [sizes, setSizes] = useState([])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  // Zoom Escape listener is only attached while the zoom modal is open.
  useEffect(() => {
    if (!zoomOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomOpen])

  const related = useMemo(() => {
    if (!product) return []
    const sameSport = PRODUCTS.filter(
      (p) => p.sport === product.sport && p.id !== product.id,
    )
    if (sameSport.length > 0) return sameSport.slice(0, 4)
    return PRODUCTS.filter((p) => p.featured && p.id !== product.id).slice(0, 4)
  }, [product])

  if (!product) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-16 text-center sm:py-24">
        <h1 className="font-display text-3xl font-semibold uppercase tracking-wide text-heading sm:text-4xl">Product not found</h1>
        <p className="mx-auto mt-4 max-w-xl text-bodytext">
          This product could not be found in the catalogue. It may have been
          removed, or the link may be incorrect.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block rounded-sm bg-primary px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover"
        >
          Browse all products
        </Link>
      </section>
    )
  }

  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    )
  }

  const handleAddToQuote = () => {
    if (sizes.length > 0) {
      sizes.forEach((size) => addToQuoteCart(product.id, qty, size))
    } else {
      addToQuoteCart(product.id, qty, null)
    }
    setAdded(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setAdded(false), 1800)
  }

  const quoteUrl = buildWhatsAppUrl(productQuoteMessage(product, qty, sizes))
  const inquiryUrl = buildWhatsAppUrl(
    `Hi AR Sports Islamabad! I have a question about:\n${product.name}\nPlease share more details.`,
  )

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid gap-10 lg:grid-cols-2"
      >
        {/* Gallery */}
        <div>
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label={`Enlarge product photo placeholder for ${product.name}`}
            className="relative flex aspect-[4/3] w-full items-center justify-center bg-brand-mist transition-opacity hover:opacity-95"
          >
            <Shirt size={96} className="text-slate-400" strokeWidth={1} />
            <span className="absolute bottom-4 left-4 rounded-sm border border-borderline bg-white/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-heading">
              Product photo coming soon — Photo {activePhoto + 1} of 3
            </span>
            <span className="absolute right-4 top-4 rounded-sm border border-borderline bg-white/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-heading">
              Click to enlarge
            </span>
          </button>
          <div className="mt-3 grid grid-cols-3 gap-3" role="group" aria-label="Product photos">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActivePhoto(i)}
                aria-pressed={activePhoto === i}
                aria-label={`Photo ${i + 1} — coming soon`}
                className={`flex aspect-[4/3] flex-col items-center justify-center gap-1 border bg-brand-mist text-bodytext transition-colors ${
                  activePhoto === i ? 'border-primary ring-2 ring-primary' : 'border-borderline hover:border-primary-dark'
                }`}
              >
                <Shirt size={28} className="text-slate-400" strokeWidth={1.25} />
                <span className="px-1 text-center text-xs font-semibold uppercase tracking-wider">
                  Photo {i + 1} — coming soon
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
            {product.category}
            {product.subcategory ? ` · ${product.subcategory}` : ''}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-heading sm:text-4xl">
            {product.name}
          </h1>
          <span className="mt-4 inline-block rounded-sm border border-brand-red bg-brand-red px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-white">
            Price on Request
          </span>
          <p className="mt-4 text-base leading-relaxed text-bodytext">
            {product.description}
          </p>
          {product.note && (
            <p className="mt-3 text-sm font-semibold text-bodytext">
              {product.note}
            </p>
          )}

          {product.customizable && (
            <p className="mt-4 border border-borderline bg-brand-mist p-4 text-sm leading-relaxed text-bodytext">
              This product can be customised for your team.{' '}
              <Link
                to={`/customizer?product=${product.id}`}
                className="font-semibold text-primary hover:underline"
              >
                Customize this product
              </Link>
            </p>
          )}

          {/* Material & specifications — the store has not provided these yet.
              This states the absence honestly; no material or spec is invented. */}
          <div className="mt-8 border border-borderline bg-brand-mist p-4 sm:p-5">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-heading">
              Material &amp; specifications
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-bodytext">
              Material and specifications for this product have not been
              provided by the store yet. Ask on WhatsApp and the store will
              confirm them before your quotation.
            </p>
            <a
              href={inquiryUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-primary hover:underline"
            >
              <MessageCircle size={15} /> Ask about material &amp; specifications on WhatsApp
            </a>
          </div>

          {/* Sizes — only for products that genuinely offer selectable sizes */}
          {product.sizes && (
            <fieldset className="mt-8">
              <legend className="font-display text-sm font-semibold uppercase tracking-wider text-heading">
                Select the sizes you need — confirmed on WhatsApp
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <label
                    key={size}
                    className={`cursor-pointer rounded-sm border px-4 py-3 font-display text-sm font-semibold uppercase tracking-wider transition-colors ${
                      sizes.includes(size)
                        ? 'border-primary-dark bg-primary-dark text-white'
                        : 'border-borderline bg-white text-heading hover:border-primary hover:text-primary'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={sizes.includes(size)}
                      onChange={() => toggleSize(size)}
                      className="sr-only"
                    />
                    {size}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Sizes are your requested sizes for the quotation — not a stock claim.
              </p>
            </fieldset>
          )}

          {/* Quantity — per size when sizes are selected */}
          <div className="mt-6">
            <span className="font-display text-sm font-semibold uppercase tracking-wider text-heading">
              {sizes.length > 0 ? 'Quantity (per size)' : 'Quantity'}
            </span>
            <div className="mt-3 inline-flex items-center border border-borderline">
              <button
                type="button"
                onClick={() => setQty((v) => Math.max(1, v - 1))}
                aria-label="Decrease quantity"
                className="p-3.5 text-heading transition-colors hover:text-primary"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center font-display text-base font-semibold" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((v) => v + 1)}
                aria-label="Increase quantity"
                className="p-3.5 text-heading transition-colors hover:text-primary"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={handleAddToQuote}
              className={`flex items-center justify-center gap-2 rounded-sm px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors ${
                added ? 'bg-primary' : 'bg-primary hover:bg-primary-hover'
              }`}
            >
              {added && <Check size={16} />}
              {added ? 'Added to Quote' : 'Add to Quote'}
            </button>
            <a
              href={quoteUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary gap-2 px-6 py-3"
            >
              <MessageCircle size={16} /> Request a Quote
            </a>
            <a
              href={inquiryUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-sm border border-primary-dark px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-heading transition-colors hover:bg-primary-dark hover:text-white"
            >
              <MessageCircle size={16} /> WhatsApp Inquiry
            </a>
          </div>
          {product.customizable && (
            <Link
              to={`/customizer?product=${product.id}`}
              className="mt-4 inline-flex items-center gap-1.5 py-2 text-sm font-semibold uppercase tracking-wider text-primary hover:underline"
            >
              <Palette size={15} /> Customize this product
            </Link>
          )}

          {/* Ordering — verified facts only. No prices, stock or delivery
              claims exist in the catalogue, so none are made here. */}
          <div className="mt-6 border border-borderline p-4 sm:p-5">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-heading">
              Ordering
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-bodytext">
              <li>Price on Request — no fixed price is listed for this product.</li>
              <li>Quotations are given via WhatsApp.</li>
              <li>Sizes you select are the sizes you are requesting in your quotation — not a stock claim.</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Zoom modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged view of ${product.name}`}
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="w-full max-w-2xl border border-borderline bg-white p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-heading">
                {product.name}
              </h2>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
                className="rounded-sm border border-borderline p-3.5 text-heading transition-colors hover:border-primary hover:text-primary"
              >
                <X size={18} />
              </button>
            </div>
            <div className="mt-6 flex aspect-[4/3] items-center justify-center bg-brand-mist">
              <Shirt size={140} className="text-slate-400" strokeWidth={1} />
            </div>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-bodytext">
              Product photo coming soon — Photo {activePhoto + 1} of 3
            </p>
          </div>
        </div>
      )}

      {/* Related products */}
      <div className="mt-16">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-heading sm:text-3xl">
          {PRODUCTS.some((p) => p.sport === product.sport && p.id !== product.id)
            ? 'Related products'
            : 'You may also like'}
        </h2>
        <span className="mt-3 red-rule" aria-hidden="true" />
        {related.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-bodytext">
            No related products yet.{' '}
            <Link to="/shop" className="font-semibold text-primary hover:underline">
              Browse the full catalogue
            </Link>
          </p>
        )}
      </div>
    </section>
  )
}

export default ProductDetails
