import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'

// Route-level code splitting: each page loads on demand, keeping the
// initial bundle small (avoids Vite's >500 kB chunk warning).
const Home = lazy(() => import('./pages/Home.jsx'))
const Shop = lazy(() => import('./pages/Shop.jsx'))
const ProductDetails = lazy(() => import('./pages/ProductDetails.jsx'))
const Customizer = lazy(() => import('./pages/Customizer.jsx'))
const CustomKits = lazy(() => import('./pages/CustomKits.jsx'))
const Teamwear = lazy(() => import('./pages/Teamwear.jsx'))
const Manufacturing = lazy(() => import('./pages/Manufacturing.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Wishlist = lazy(() => import('./pages/Wishlist.jsx'))
const QuoteCart = lazy(() => import('./pages/QuoteCart.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function App() {
  return (
    // reducedMotion="user" makes every framer-motion animation in the app
    // (all whileInView / animate transitions) respect the OS Reduce Motion
    // setting — instant instead of sliding/fading — without removing
    // motion for everyone else.
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-bodytext font-sans">
        <div aria-hidden="true" className="h-1 w-full" style={{ background: 'var(--brand-gradient)' }} />
        <Header />
        <main>
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
                  Loading…
                </p>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:sport" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/customizer" element={<Customizer />} />
              <Route path="/custom-kits" element={<CustomKits />} />
              <Route path="/teamwear" element={<Teamwear />} />
              <Route path="/manufacturing" element={<Manufacturing />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/quote-cart" element={<QuoteCart />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  )
}

export default App
