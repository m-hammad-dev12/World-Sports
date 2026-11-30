import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import Hero from '../sections/Hero.jsx'
import HowItWorks from '../sections/HowItWorks.jsx'
import Categories from '../sections/Categories.jsx'
import FeaturedCollections from '../sections/FeaturedCollections.jsx'
import FeaturedProducts from '../sections/FeaturedProducts.jsx'
import BestSellers from '../sections/BestSellers.jsx'
import CustomSportswear from '../sections/CustomSportswear.jsx'
import Manufacturing from '../sections/Manufacturing.jsx'
import BrandStory from '../sections/BrandStory.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { BUSINESS } from '../data/business.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'

function Home() {
  useDocumentTitle(
    'AR Sports Islamabad | Custom Sportswear, Sublimation Jerseys & Teamwear',
    'AR Sports Islamabad — premium custom sportswear, sublimation jerseys and team uniforms since 2018. Request a quote on WhatsApp.',
  )
  const whatsappUrl = buildWhatsAppUrl(
    'Hi AR Sports Islamabad! I would like a quote for team sportswear.',
  )
  return (
    <>
      <Hero />
      <HowItWorks />
      <Categories />
      <FeaturedCollections />
      <FeaturedProducts />
      <BestSellers />
      <CustomSportswear />
      <Manufacturing />
      <BrandStory />
      {/* Final WhatsApp CTA (M2) — same .cta-banner / .btn-primary-inverse
          pattern as the CustomKits and Manufacturing closers. */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="cta-banner"
        >
          <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">
            Ready to order your team kit?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            Share your requirements on WhatsApp and we will prepare your
            design and quotation.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary-inverse"
            >
              <MessageCircle size={16} /> WhatsApp Us — {BUSINESS.whatsappDisplay}
            </a>
            <Link
              to="/contact"
              className="btn-outline-light px-8"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  )
}

export default Home
