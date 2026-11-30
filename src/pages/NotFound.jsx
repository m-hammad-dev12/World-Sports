import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

export default function NotFound() {
  useDocumentTitle('Page Not Found | AR Sports Islamabad')
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand-red">
        404 — Page not found
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold uppercase tracking-wide text-brand sm:text-5xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-neutral-600">
        The page you&apos;re looking for isn&apos;t part of the AR Sports website.
        Browse the collection, or design a custom kit instead.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-sm bg-brand-red px-7 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#93101f]"
        >
          Back to Home
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center justify-center rounded-sm border border-brand px-7 py-3 font-display text-sm font-semibold uppercase tracking-wider text-brand transition-colors hover:bg-brand hover:text-white"
        >
          Browse Sportswear
        </Link>
        <Link
          to="/customizer"
          className="inline-flex items-center justify-center rounded-sm border border-brand px-7 py-3 font-display text-sm font-semibold uppercase tracking-wider text-brand transition-colors hover:bg-brand hover:text-white"
        >
          Customize Your Kit
        </Link>
      </div>
    </section>
  )
}
