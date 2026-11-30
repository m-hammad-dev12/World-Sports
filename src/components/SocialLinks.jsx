// Shared social links — the single source of truth for every social
// icon row on the site (footer, Contact page, mobile drawer).
//
// Driven ONLY by BUSINESS.socials: Instagram, TikTok, Threads and X.
// There is NO verified Facebook or LinkedIn URL anywhere in the
// project, so neither is listed here — do not add one without a
// verified URL from the owner.
//
// lucide-react has no brand icons, so all four socials use compact
// styled text labels (no fake brand icons). Every link opens in a new
// tab with rel="noreferrer" and a labelled, 44px-minimum touch target.

import { BUSINESS } from '../data/business.js'

const LABELS = [
  { key: 'instagram', label: 'Instagram' },
  { key: 'tiktok', label: 'TikTok' },
  { key: 'threads', label: 'Threads' },
  { key: 'x', label: 'X' },
]

const VARIANTS = {
  // Dark surfaces — currently unused: no dark surface uses SocialLinks
  // after the light theme (footer and drawer are white now). Kept so a
  // future dark context can opt in without re-creating the variant.
  dark: 'border-white/20 text-white/70 hover:-translate-y-0.5 hover:border-brand-red hover:text-white',
  // Light surfaces: footer, mobile drawer, Contact page. Secondary
  // (bodytext) labels, primary on hover — no dark fill.
  light:
    'border-borderline text-bodytext hover:-translate-y-0.5 hover:border-primary hover:text-primary',
}

function SocialLinks({ variant = 'dark', className = '' }) {
  const socials = LABELS.map(({ key, label }) => ({
    label,
    href: BUSINESS.socials?.[key],
  })).filter((social) => Boolean(social.href))

  if (socials.length === 0) return null

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`AR Sports on ${social.label}`}
            className={`inline-flex min-h-11 items-center rounded-full border px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-all ${VARIANTS[variant] ?? VARIANTS.dark}`}
          >
            {social.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks
