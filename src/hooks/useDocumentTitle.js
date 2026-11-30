import { useEffect } from 'react'

// Sets document.title and <meta name="description"> for the current page.
// Call once per page with its full title (brand suffix included by the
// caller) and a plain-text description written from verified business facts
// only — no invented claims, prices, reviews or statistics.
// The description argument is optional: pages that pass none keep the
// homepage description from index.html.
export default function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title
    if (!description) return
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', description)
  }, [title, description])
}
