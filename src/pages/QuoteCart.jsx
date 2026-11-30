import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle, Minus, Plus, Trash2 } from 'lucide-react'
import { PRODUCTS } from '../data/products.js'
import { useShop } from '../store/ShopContext.jsx'
import { buildWhatsAppUrl, quoteCartMessage } from '../utils/whatsapp.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function QuoteCart() {
  useDocumentTitle(
    'Request a Quote | AR Sports Islamabad',
    'Request a quote from AR Sports Islamabad — review your selected products and send your quote request on WhatsApp. Price on Request.',
  )
  const { quoteCart, updateQty, removeFromQuoteCart, clearQuoteCart } = useShop()
  // Inline two-step clear: first tap arms the confirm, second tap clears.
  // No native browser confirm dialog — the prompt is styled like the
  // rest of the page.
  const [confirmClear, setConfirmClear] = useState(false)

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
        <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-heading sm:text-4xl">
          Request a Quote
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-bodytext">
          Review the products you added for quotation. Prices are confirmed on WhatsApp — no payment here.
        </p>
        <span className="mt-4 red-rule" aria-hidden="true" />
      </motion.div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-md border border-borderline bg-brand-mist p-8 text-center sm:p-12">
          <h2 className="mt-4 font-display text-2xl font-semibold uppercase tracking-wide text-heading">
            Your quote list is empty.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-bodytext">
            Add products to your quote list and send them all in one WhatsApp message.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block rounded-sm bg-primary px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover"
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
                className="flex flex-col gap-4 rounded-md border border-borderline bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <Link
                    to={`/product/${item.product.id}`}
                    className="font-display text-lg font-semibold uppercase leading-snug tracking-wide text-heading hover:text-primary"
                  >
                    {item.product.name}
                  </Link>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted">
                    {item.product.category}
                    {item.product.subcategory ? ` · ${item.product.subcategory}` : ''}
                  </p>
                  {item.size && (
                    <p className="mt-1 text-sm text-bodytext">
                      Size requested: <span className="font-semibold text-heading">{item.size}</span>
                    </p>
                  )}
                  <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-brand-red">
                    Price on Request
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-borderline">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, Math.max(1, item.qty - 1), item.size)}
                      aria-label={`Decrease quantity of ${item.product.name}`}
                      className="p-3.5 text-heading transition-colors hover:text-primary"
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
                      className="p-3.5 text-heading transition-colors hover:text-primary"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromQuoteCart(item.id, item.size)}
                    aria-label={`Remove ${item.product.name} from quote list`}
                    className="rounded-sm border border-borderline p-3.5 text-muted transition-colors hover:border-primary hover:text-primary"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Summary */}
          <aside className="h-fit rounded-md border border-borderline bg-brand-mist p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-heading">
              Summary
            </h2>
            <p className="mt-3 text-bodytext">
              {items.length} {items.length === 1 ? 'item' : 'items'} ({totalQty} total) — Price on Request
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-6 gap-2 px-6"
            >
              <MessageCircle size={16} /> Request Quote on WhatsApp
            </a>
            {confirmClear ? (
              <div
                className="mt-3 rounded-md border border-brand-red bg-white p-4"
                role="alert"
              >
                <p className="text-sm font-semibold text-heading">
                  Remove all items from your quote?
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      clearQuoteCart()
                      setConfirmClear(false)
                    }}
                    className="flex-1 rounded-sm bg-brand-red px-4 py-3 font-display text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-dark"
                  >
                    Yes, clear all
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="flex-1 rounded-sm border border-borderline px-4 py-3 font-display text-xs font-semibold uppercase tracking-wider text-heading transition-colors hover:border-primary hover:text-primary"
                  >
                    Keep items
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="mt-3 w-full rounded-sm border border-primary-dark px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-heading transition-colors hover:bg-primary-dark hover:text-white"
              >
                Clear Quote
              </button>
            )}
            <p className="mt-5 text-sm text-muted">
              No payment here — quotations only, confirmed on WhatsApp.
            </p>
          </aside>
        </div>
      )}
    </section>
  )
}

export default QuoteCart
