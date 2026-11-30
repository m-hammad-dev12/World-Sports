import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle, Minus, Plus, Trash2 } from 'lucide-react'
import { PRODUCTS } from '../data/products.js'
import { useShop } from '../store/ShopContext.jsx'
import { buildWhatsAppUrl, quoteCartMessage } from '../utils/whatsapp.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function QuoteCart() {
  useDocumentTitle('Request a Quote | AR Sports Islamabad')
  const { quoteCart, updateQty, removeFromQuoteCart, clearQuoteCart } = useShop()

  const items = quoteCart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id)
      return product ? { ...item, product } : null
    })
    .filter(Boolean)

  const totalQty = items.reduce((sum, item) => sum + item.qty, 0)

  const whatsappUrl = buildWhatsAppUrl(
    quoteCartMessage(
      items.map((item) => ({ name: item.product.name, qty: item.qty, size: item.size })),
    ),
  )

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">
          Quotation
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-brand sm:text-4xl">
          Request a Quote
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600">
          Review the products you added for quotation. Prices are confirmed on WhatsApp — no payment here.
        </p>
        <span className="mt-4 block h-0.5 w-12 bg-brand-red" aria-hidden="true" />
      </motion.div>

      {items.length === 0 ? (
        <div className="mt-10 border border-neutral-200 bg-neutral-50 p-8 text-center sm:p-12">
          <h2 className="mt-4 font-display text-2xl font-semibold uppercase tracking-wide text-brand">
            Your quote list is empty.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-neutral-600">
            Add products to your quote list and send them all in one WhatsApp message.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block rounded-sm bg-brand px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-red"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {/* Items */}
          <ul className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <li
                key={`${item.id}-${item.size || 'nosize'}`}
                className="flex flex-col gap-4 border border-neutral-200 bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <Link
                    to={`/product/${item.product.id}`}
                    className="font-display text-lg font-semibold uppercase leading-snug tracking-wide text-brand hover:text-brand-red"
                  >
                    {item.product.name}
                  </Link>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    {item.product.category}
                    {item.product.subcategory ? ` · ${item.product.subcategory}` : ''}
                  </p>
                  {item.size && (
                    <p className="mt-1 text-sm text-neutral-600">
                      Size requested: <span className="font-semibold text-brand">{item.size}</span>
                    </p>
                  )}
                  <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-brand-red">
                    Price on Request
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-neutral-300">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, Math.max(1, item.qty - 1), item.size)}
                      aria-label={`Decrease quantity of ${item.product.name}`}
                      className="p-2.5 text-brand transition-colors hover:text-brand-red"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="w-8 text-center font-display text-sm font-semibold" aria-live="polite">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, item.qty + 1, item.size)}
                      aria-label={`Increase quantity of ${item.product.name}`}
                      className="p-2.5 text-brand transition-colors hover:text-brand-red"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromQuoteCart(item.id, item.size)}
                    aria-label={`Remove ${item.product.name} from quote list`}
                    className="rounded-sm border border-neutral-300 p-2.5 text-neutral-500 transition-colors hover:border-brand-red hover:text-brand-red"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Summary */}
          <aside className="h-fit border border-neutral-200 bg-neutral-50 p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-brand">
              Summary
            </h2>
            <p className="mt-3 text-neutral-600">
              {items.length} {items.length === 1 ? 'item' : 'items'} ({totalQty} total) — Price on Request
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex items-center justify-center gap-2 rounded-sm bg-brand-red px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand"
            >
              <MessageCircle size={16} /> Request Quote on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Remove all items from your quote?')) {
                  clearQuoteCart()
                }
              }}
              className="mt-3 w-full rounded-sm border border-brand px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-brand transition-colors hover:bg-brand hover:text-white"
            >
              Clear Quote
            </button>
            <p className="mt-5 text-sm text-neutral-500">
              No payment here — quotations only, confirmed on WhatsApp.
            </p>
          </aside>
        </div>
      )}
    </section>
  )
}

export default QuoteCart
