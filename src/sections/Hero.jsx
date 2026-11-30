import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronDown, Clock } from 'lucide-react'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

function Hero() {
  const [videoStatus, setVideoStatus] = useState('checking')

  // m19: the mobile/desktop choice is re-run whenever the viewport
  // crosses 640px (debounced matchMedia listener), not just once on
  // mount — resizing afterwards no longer serves the wrong file.
  useEffect(() => {
    let cancelled = false
    let timer = null
    const check = () => {
      // Below `sm` the hero serves the portrait mobile rendition;
      // desktop keeps the 16:9 file. Check whichever file this
      // viewport will use.
      const isMobile = window.matchMedia('(max-width: 639px)').matches
      const url = isMobile
        ? '/videos/hero-sports-mobile.mp4'
        : '/videos/hero-sports.mp4'
      fetch(url, { method: 'HEAD' })
        .then((res) => {
          // NOTE: under SPA fallback (Vite preview / Vercel rewrites) a
          // missing file returns index.html with HTTP 200, so status
          // alone is NOT proof the footage exists — only trust it when
          // the content is a real video.
          const type = res.headers.get('content-type') || ''
          if (!cancelled)
            setVideoStatus(res.ok && type.startsWith('video/') ? 'available' : 'unavailable')
        })
        .catch(() => {
          if (!cancelled) setVideoStatus('unavailable')
        })
    }
    check()
    const mq = window.matchMedia('(max-width: 639px)')
    const onChange = () => {
      if (timer) clearTimeout(timer)
      timer = setTimeout(check, 200)
    }
    mq.addEventListener('change', onChange)
    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
      mq.removeEventListener('change', onChange)
    }
  }, [])

  return (
    <section className="relative flex min-h-[85svh] items-center overflow-hidden bg-scrim lg:min-h-svh">
      <style>{`
        @keyframes hero-kenburns {
          from { transform: scale(1); }
          to { transform: scale(1.08); }
        }
        .hero-kenburns {
          animation: hero-kenburns 20s ease-out forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-kenburns { animation: none; }
          .hero-scroll-chevron { animation: none !important; }
        }
        @keyframes hero-chevron {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(6px); opacity: 0.6; }
        }
        .hero-scroll-chevron {
          animation: hero-chevron 1.8s ease-in-out infinite;
        }
      `}</style>

      {/* Poster still with slow Ken Burns zoom — WebP first (M10),
          JPEG fallback. */}
      <picture className="absolute inset-0 h-full w-full" aria-hidden="true">
        <source
          type="image/webp"
          srcSet="/videos/hero-poster-800.webp 800w, /videos/hero-poster.webp 1920w"
          sizes="100vw"
        />
        <img
          src="/videos/hero-poster.jpg"
          alt=""
          aria-hidden="true"
          width="1920"
          height="1280"
          className="hero-kenburns absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      {/* Video replaces the still only when real footage exists.
          onError is the second line of defence: if the file turns out not
          to be playable video, fall back to the poster + coming-soon badge.
          Below `sm` the browser picks the portrait mobile rendition
          (540x960, ~2.1 MB); desktop keeps the 16:9 file. `preload`
          stays at metadata so the poster + overlay render first and the
          video never blocks the hero text. */}
      {videoStatus === 'available' && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          poster="/videos/hero-poster.jpg"
          preload="metadata"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          onError={() => setVideoStatus('unavailable')}
        >
          <source
            src="/videos/hero-sports-mobile.mp4"
            type="video/mp4"
            media="(max-width: 639px)"
          />
          <source src="/videos/hero-sports.mp4" type="video/mp4" />
        </video>
      )}

      {/* Navy overlay for readable text */}
      <div
        className="absolute inset-0 bg-scrim/60"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-scrim/80 via-scrim/20 to-scrim/40"
        aria-hidden="true"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
      >
        <motion.p
          variants={item}
          className="text-xs font-bold uppercase tracking-[0.3em] text-white/80 sm:text-sm"
        >
          AR Sports Islamabad <span className="mx-2 text-brand-red">|</span> Since 2018
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-5 max-w-4xl font-display text-4xl font-bold uppercase leading-[1.05] tracking-wide text-white sm:text-6xl lg:text-7xl"
        >
          Built for your team.
          <br />
          Designed for your game.
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
        >
          Premium custom sportswear, sublimation jerseys and team uniforms
          designed to represent your identity.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4"
        >
          <Link
            to="/shop"
            className="btn-primary"
          >
            Explore Collection
          </Link>
          <Link
            to="/customizer"
            className="btn-outline-light"
          >
            Customize Your Kit
          </Link>
        </motion.div>

        <motion.p
          variants={item}
          className="mt-10 text-xs font-semibold uppercase tracking-[0.25em] text-white/80"
        >
          Custom Sportswear <span className="mx-1 text-brand-red">|</span> Teamwear{' '}
          <span className="mx-1 text-brand-red">|</span> Performance
        </motion.p>
      </motion.div>

      {/* Honest badge — the poster is a still until footage exists.
          Anchored to the top (m19) so it can never collide with the
          scroll chevron at the bottom on a 320px screen. */}
      {videoStatus === 'unavailable' && (
        <p className="absolute left-4 top-5 z-10 inline-flex items-center gap-2 rounded-sm bg-black/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/85 sm:left-6 lg:left-8">
          <Clock size={13} className="text-brand-red" />
          Video footage coming soon
        </p>
      )}

      {/* Scroll indicator */}
      <a
        href="#categories"
        aria-label="Scroll to categories"
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-white/80 transition-colors hover:text-white"
      >
        <ChevronDown size={28} className="hero-scroll-chevron" />
      </a>
    </section>
  )
}

export default Hero
