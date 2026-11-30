import { Link } from 'react-router-dom'
import { ArrowRight, ImageOff } from 'lucide-react'

function CategoryCard({ image, title, description, link }) {
  return (
    <Link
      to={link}
      className="group relative block overflow-hidden bg-brand-mist transition-shadow duration-300 hover:shadow-xl hover:shadow-black/20"
      aria-label={`Explore ${title}`}
    >
      {image ? (
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:aspect-[3/4]"
        />
      ) : (
        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 text-white/40 sm:aspect-[3/4]">
          <ImageOff size={40} strokeWidth={1.25} />
          <span className="px-4 text-center text-xs font-semibold uppercase tracking-wider">
            Image coming soon
          </span>
        </div>
      )}

      {/* Dark overlay for legibility */}
      <div className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/55" aria-hidden="true" />

      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-white/75">{description}</p>
        )}
        <span className="mt-3 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-white">
          Explore
          <ArrowRight
            size={16}
            className="text-brand-red transition-transform group-hover:translate-x-1"
          />
        </span>
        <span
          className="mt-2 block h-0.5 w-0 bg-brand-red transition-all duration-300 group-hover:w-12"
          aria-hidden="true"
        />
      </div>
    </Link>
  )
}

export default CategoryCard
