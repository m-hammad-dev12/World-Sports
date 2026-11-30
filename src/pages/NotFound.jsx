import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

export default function NotFound() {
  useDocumentTitle(
    'Page Not Found | AR Sports Islamabad',
    'Page not found — AR Sports Islamabad. The page you are looking for does not exist. Browse the shop or design a custom kit instead.',
  )
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand-red">
        404 — Page not found
      </p>
      <h1 className="mt-4 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-heading sm:text-4xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-bodytext">
        The page you&apos;re looking for isn&apos;t part of the AR Sports website.
        Browse the collection, or design a custom kit instead.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          to="/"
          className="btn-primary px-7 py-3"
        >
          Back to Home
        </Link>
        <Link
          to="/shop"
          className="btn-outline-dark px-7 py-3"
        >
          Browse Sportswear
        </Link>
        <Link
          to="/customizer"
          className="btn-outline-dark px-7 py-3"
        >
          Customize Your Kit
        </Link>
      </div>
    </section>
  )
}
