import { useEffect } from 'react'

// Sets document.title for the current page. Call once per page with its
// full title (brand suffix included by the caller).
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}
