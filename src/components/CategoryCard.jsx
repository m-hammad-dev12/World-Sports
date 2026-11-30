import { Link } from 'react-router-dom'
import { ArrowRight, ImageOff } from 'lucide-react'

// WebP-first image with a JPEG fallback (M10). `image` is the JPEG path;
// the matching `.webp` and `-800.webp` derivatives live beside it in
// public/images. `width`/`height` are the source dimensions (CLS guard).
// `objectPosition` is the per-image crop anchor for the portrait 3:4
// crop on `sm`+ — the 7:3 / 3:1 sources lose most of the frame there,
// so the anchor keeps the subject in view (chosen from the photo:
// football's ball and players sit right of centre; baseball's pitcher
// and the teamwear group are centred; 3:2 sources use centre).
function CategoryCard({ image, title, description, link, width, height, objectPosition }) {
  const webp = image.replace(/\.jpg$/, '.webp')
  const webp800 = image.replace(/\.jpg$/, '-800.webp')
  const position = objectPosition || 'center'
  return (
    <Link
      to={link}
      className="group relative block overflow-hidden rounded-md bg-brand-mist shadow-sm transition-shadow duration-300 hover:shadow-lg"
      aria-label={`Explore ${title}`}
    >
      {image ? (
        <picture>
          <source
            type="image/webp"
            srcSet={`${webp800} 800w, ${webp} ${width}w`}
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          />
          <img
            src={image}
            alt={title}
            loading="lazy"
            width={width}
            height={height}
            style={{ objectPosition: position }}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:aspect-[3/4]"
          />
        </picture>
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
