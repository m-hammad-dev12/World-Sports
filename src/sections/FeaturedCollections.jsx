import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

// Source dimensions are the PIL-measured sizes (CLS guard via
// width/height). WebP derivatives (`.webp` + `-800.webp`) live beside
// each JPEG in public/images; the <picture> serves WebP first with the
// JPEG as fallback (M10). The 7:3 / 3:1 sources are cropped to 16:9
// (16:8 for the featured card), so the vertical centre is kept — the
// subjects sit mid-frame in these shots.
const COLLECTIONS = [
  {
    title: 'Football Performance Collection',
    link: '/shop/football',
    image: '/images/collection-football-performance.jpg',
    width: 1920,
    height: 1280,
    featured: true,
  },
  {
    title: 'Cricket Teamwear Collection',
    link: '/shop/cricket',
    image: '/images/collection-cricket-teamwear.jpg',
    width: 2736,
    height: 912,
    featured: false,
  },
  {
    title: 'Basketball Uniform Collection',
    link: '/customizer?sport=basketball',
    image: '/images/collection-basketball-uniform.jpg',
    width: 2352,
    height: 1008,
    featured: false,
  },
  {
    title: 'Custom Sublimation Collection',
    link: '/customizer',
    image: '/images/collection-custom-sublimation.jpg',
    width: 1920,
    height: 1280,
    featured: false,
  },
  {
    title: 'Training Wear Collection',
    link: '/custom-kits',
    image: '/images/collection-training-wear.jpg',
    width: 2352,
    height: 1008,
    featured: false,
  },
  {
    title: 'Tracksuits Collection',
    link: '/custom-kits',
    image: '/images/collection-tracksuits.jpg',
    width: 1920,
    height: 1280,
    featured: false,
  },
]

function FeaturedCollections() {
  return (
    <section className="bg-brand-mist">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading eyebrow="Collections" title="Featured Collections" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {COLLECTIONS.map((collection, index) => {
            const isLast = index === COLLECTIONS.length - 1
            const webp = collection.image.replace(/\.jpg$/, '.webp')
            const webp800 = collection.image.replace(/\.jpg$/, '-800.webp')
            // m1: 6 items with the featured card spanning 2 columns is
            // 7 cells in a 3-column grid — the last row held 1 card and
            // 2 empty cells. The last card now spans the full row
            // (2 cols on `sm`, 3 on `lg`) as a banner, so no cell is
            // empty: sm rows are 2 / 2 / 2 / 2, lg rows are 3 / 3 / 3.
            return (
              <Link
                key={collection.title}
                to={collection.link}
                className={`group relative block overflow-hidden rounded-md bg-brand-mist shadow-sm transition-shadow duration-300 hover:shadow-lg ${
                  collection.featured ? 'sm:col-span-2 lg:row-span-1' : ''
                } ${isLast ? 'sm:col-span-2 lg:col-span-3' : ''}`}
                aria-label={`View ${collection.title}`}
              >
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${webp800} 800w, ${webp} ${collection.width}w`}
                    sizes={
                      collection.featured
                        ? '(max-width: 639px) 100vw, (max-width: 1023px) 100vw, 66vw'
                        : isLast
                          ? '(max-width: 639px) 100vw, 100vw'
                          : '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw'
                    }
                  />
                  <img
                    src={collection.image}
                    alt={collection.title}
                    loading="lazy"
                    width={collection.width}
                    height={collection.height}
                    className={`w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 ${
                      collection.featured
                        ? 'aspect-[16/9] sm:aspect-[16/8]'
                        : isLast
                          ? 'aspect-[16/9] lg:aspect-[21/9]'
                          : 'aspect-[16/9]'
                    }`}
                  />
                </picture>
                <div
                  className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/55"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                  <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-white sm:text-2xl">
                    {collection.title}
                  </h3>
                  <span className="btn-primary mt-3 gap-2 px-4 py-3 text-xs group-hover:bg-primary-hover">
                    View Collection
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedCollections
