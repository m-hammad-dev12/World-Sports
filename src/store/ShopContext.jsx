import { createContext, useContext, useEffect, useState } from 'react'
import { PRODUCTS } from '../data/products.js'

const WISHLIST_KEY = 'ar-sports-wishlist'
const QUOTE_CART_KEY = 'ar-sports-quote-cart'

// Known catalogue ids — stored wishlist/quote-cart entries for products
// that no longer exist are dropped so header badges can't disagree with
// the pages after catalogue changes.
const KNOWN_PRODUCT_IDS = new Set(PRODUCTS.map((p) => p.id))

const ShopContext = createContext(null)

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    // Only accept parsed values that are actually arrays; anything else
    // (an object, a string, a number) falls back to the empty default.
    return Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Quota exceeded / private mode — persistence is best-effort; the
    // in-memory state still works for this session.
  }
}

export function ShopProvider({ children }) {
  const [wishlist, setWishlist] = useState(() =>
    load(WISHLIST_KEY, []).filter((id) => KNOWN_PRODUCT_IDS.has(id)),
  )
  const [quoteCart, setQuoteCart] = useState(() =>
    load(QUOTE_CART_KEY, []).filter(
      (item) => item && KNOWN_PRODUCT_IDS.has(item.id),
    ),
  )

  useEffect(() => {
    save(WISHLIST_KEY, wishlist)
  }, [wishlist])

  useEffect(() => {
    save(QUOTE_CART_KEY, quoteCart)
  }, [quoteCart])

  function addToWishlist(id) {
    setWishlist((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  function removeFromWishlist(id) {
    setWishlist((prev) => prev.filter((item) => item !== id))
  }

  function toggleWishlist(id) {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  function addToQuoteCart(id, qty = 1, size = null) {
    setQuoteCart((prev) => {
      const existing = prev.find((item) => item.id === id && item.size === size)
      if (existing) {
        return prev.map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: item.qty + qty }
            : item,
        )
      }
      return [...prev, { id, qty, size }]
    })
  }

  function removeFromQuoteCart(id, size = null) {
    setQuoteCart((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size)),
    )
  }

  function updateQty(id, qty, size = null) {
    // Clamped at 1: the minus button can never remove an item — removal
    // is only via the explicit Remove button (removeFromQuoteCart).
    const nextQty = Math.max(1, qty)
    setQuoteCart((prev) =>
      prev.map((item) =>
        item.id === id && item.size === size ? { ...item, qty: nextQty } : item,
      ),
    )
  }

  function clearQuoteCart() {
    setQuoteCart([])
  }

  const value = {
    wishlist,
    quoteCart,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    addToQuoteCart,
    removeFromQuoteCart,
    updateQty,
    clearQuoteCart,
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used within ShopProvider')
  return ctx
}
