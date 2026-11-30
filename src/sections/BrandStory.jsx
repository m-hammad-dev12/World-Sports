import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function BrandStory() {
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">
            Our Story
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold uppercase leading-tight tracking-wide sm:text-4xl lg:text-5xl">
            AR Sports Islamabad — Engineered for the Game.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/80">
            Since 2018, AR Sports Islamabad has made custom sportswear and
            sublimation teamwear for clubs, teams and organizations — jerseys,
            kits and uniforms designed around each team&apos;s identity.
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            Based in Rawalpindi, we work WhatsApp-first: share your
            requirements with us and we discuss your design and quotation
            directly with you.
          </p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-white/90">
            Owned by Riaz Hussain Khan and Adnan Wahab
          </p>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center justify-center rounded-sm bg-brand-red px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#93101f]"
          >
            Our Story
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default BrandStory
