import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import JerseyPreview from '../customizer/JerseyPreview.jsx'
import ColorPicker from '../customizer/ColorPicker.jsx'
import LogoUploader from '../customizer/LogoUploader.jsx'
import { PRODUCTS } from '../data/products.js'
import { buildWhatsAppUrl, customizerMessage } from '../utils/whatsapp.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

const SPORTS = [
  'Football',
  'Cricket',
  'Basketball',
  'Volleyball',
  'Baseball',
  'Martial Arts',
  'Tennis',
  'Padel',
]

// Sports whose custom kit is a jersey/shirt (the 2D preview above) —
// rackets are products sold in the shop, not customised here.
const RACKET_SPORTS = ['Tennis', 'Padel']

const TEMPLATES = ['Classic', 'Modern', 'Performance', 'Striped', 'Geometric']

const SIZES = ['S', 'M', 'L', 'XL', 'XXL']

// Brand tokens from :root (src/index.css) — the default jersey a visitor
// sees is brand blue/red, not black/red.
const DEFAULT_COLORS = {
  primary: '#1675D1',
  secondary: '#FFFFFF',
  accent: '#E52E26',
  sleeve: '#1675D1',
  collar: '#E52E26',
}

const COLOR_LABELS = [
  ['primary', 'Primary'],
  ['secondary', 'Secondary'],
  ['accent', 'Accent'],
  ['sleeve', 'Sleeve'],
  ['collar', 'Collar'],
]

function sportFromParam(value) {
  if (!value) return null
  // Normalise slugs such as "martial-arts" (and stray casing/spacing)
  // before matching against the display names in SPORTS.
  const normalised = value.toLowerCase().replace(/-/g, ' ').trim()
  const match = SPORTS.find((s) => s.toLowerCase() === normalised)
  return match || null
}

// The raw ?sport= value when it names no sport we customise — returned
// so the page can say so out loud instead of silently falling back.
function unknownSportParam(searchParams) {
  const productId = searchParams.get('product')
  const product = productId
    ? PRODUCTS.find((p) => p.id === productId)
    : null
  // A valid product decides the sport, so a stray ?sport= is irrelevant.
  if (product && sportFromParam(product.sport)) return null
  const raw = searchParams.get('sport')
  if (!raw) return null
  return sportFromParam(raw) ? null : raw.trim()
}

function slugifySport(sport) {
  return (sport || '').toLowerCase().replace(/\s+/g, '-').trim()
}

function initialDesign(searchParams) {
  const productId = searchParams.get('product')
  const product = productId
    ? PRODUCTS.find((p) => p.id === productId)
    : null
  const productSport = product ? sportFromParam(product.sport) : null
  // An unknown ?sport= falls back to the first sport — but the page
  // surfaces that with a visible notice (see unknownSportParam), so the
  // fallback is never silent.
  const sport =
    productSport || sportFromParam(searchParams.get('sport')) || SPORTS[0]
  return {
    sport,
    template: 'Classic',
    colors: { ...DEFAULT_COLORS },
    teamName: 'AR SPORTS',
    playerName: '',
    playerNumber: 10,
    quantity: 1,
    sizes: [],
    teamLogoUrl: null,
    sponsorLogoUrl: null,
    basedOn: product ? product.name : null,
  }
}

function StepHeading({ number, title, hint }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-scrim font-display text-base font-semibold text-white">
        {number}
      </span>
      <div>
        <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-heading">
          {title}
        </h2>
        {hint && <p className="mt-0.5 text-sm text-muted">{hint}</p>}
      </div>
    </div>
  )
}

function Customizer() {
  useDocumentTitle(
    'Design Your Kit — Jersey Customizer | AR Sports Islamabad',
    'Design your own custom sublimation jersey — pick your sport, colours, name and number with the AR Sports Islamabad customizer, then send it on WhatsApp for a quote.',
  )
  const [searchParams] = useSearchParams()
  const [design, setDesign] = useState(() => initialDesign(searchParams))
  const [unknownSport, setUnknownSport] = useState(() =>
    unknownSportParam(searchParams),
  )
  const [view, setView] = useState('front')
  const [downloadError, setDownloadError] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const previewRef = useRef(null)

  // Re-initialise when ?sport= / ?product= changes while already on the
  // page (e.g. a "Customize this product" link from another product).
  useEffect(() => {
    setDesign(initialDesign(searchParams))
    setUnknownSport(unknownSportParam(searchParams))
    setView('front')
  }, [searchParams])

  const update = (patch) => setDesign((d) => ({ ...d, ...patch }))
  const updateColor = (key, value) =>
    setDesign((d) => ({ ...d, colors: { ...d.colors, [key]: value } }))

  // A manual sport change invalidates "Based on" — the based-on product
  // belongs to a different sport, so clear it rather than show a stale one.
  // It also clears the unknown-sport notice: the visitor has now chosen.
  const handleSportChange = (sport) => {
    setDesign((d) => ({ ...d, sport, basedOn: null }))
    setUnknownSport(null)
  }

  const toggleSize = (size) =>
    setDesign((d) => ({
      ...d,
      sizes: d.sizes.includes(size)
        ? d.sizes.filter((s) => s !== size)
        : [...d.sizes, size],
    }))

  const resetColors = () => update({ colors: { ...DEFAULT_COLORS } })

  const startOver = () => {
    setDesign(initialDesign(searchParams))
    setView('front')
    setDownloadError('')
    setResetKey((k) => k + 1)
  }

  const designForMessage = useMemo(
    () => ({
      sport: design.sport,
      template: design.template,
      basedOn: design.basedOn,
      colors: design.colors,
      teamName: design.teamName,
      playerName: design.playerName,
      playerNumber: design.playerNumber,
      sizes: design.sizes,
      quantity: design.quantity,
      teamLogo: Boolean(design.teamLogoUrl),
      sponsorLogo: Boolean(design.sponsorLogoUrl),
    }),
    [design],
  )

  const whatsappUrl = buildWhatsAppUrl(customizerMessage(designForMessage))

  async function downloadPreview() {
    setDownloadError('')
    // Kept outside the try so the catch can fall back to an SVG download.
    let markup = ''
    try {
      const svg = previewRef.current?.querySelector('svg')
      if (!svg) throw new Error('no svg')
      const clone = svg.cloneNode(true)
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
      markup = new XMLSerializer().serializeToString(clone)
      const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      try {
        const img = new Image()
        await new Promise((resolve, reject) => {
          img.onload = resolve
          img.onerror = () =>
            reject(new Error('Could not render the preview image.'))
          img.src = url
        })
        const canvas = document.createElement('canvas')
        canvas.width = 800
        canvas.height = 880
        const ctx = canvas.getContext('2d')
        if (!ctx) throw new Error('Could not get a 2D canvas context.')
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        const png = await new Promise((resolve, reject) => {
          canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png')
        })
        const pngUrl = URL.createObjectURL(png)
        const a = document.createElement('a')
        a.href = pngUrl
        a.download = `ar-sports-${slugifySport(design.sport)}-jersey-${view}.png`
        document.body.appendChild(a)
        a.click()
        a.remove()
        setTimeout(() => URL.revokeObjectURL(pngUrl), 5000)
      } finally {
        URL.revokeObjectURL(url)
      }
    } catch {
      if (markup) {
        // PNG rendering failed (e.g. uploaded logos taint the canvas in
        // this browser) — fall back to the serialised SVG itself.
        const svgBlob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' })
        const svgUrl = URL.createObjectURL(svgBlob)
        const a = document.createElement('a')
        a.href = svgUrl
        a.download = `ar-sports-${slugifySport(design.sport)}-jersey-${view}.svg`
        document.body.appendChild(a)
        a.click()
        a.remove()
        setTimeout(() => URL.revokeObjectURL(svgUrl), 5000)
        setDownloadError(
          "PNG download isn't available in this browser — your design was downloaded as an SVG instead.",
        )
      } else {
        setDownloadError(
          "Preview download isn't available with uploaded logos in this browser — your design is still ready to send on WhatsApp.",
        )
      }
    }
  }

  const numberValue =
    design.playerNumber === '' ? '' : String(design.playerNumber)

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-heading sm:text-4xl">
        Design Your Kit
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-bodytext">
        Pick a sport and template, choose your colours, add names and numbers,
        then send the finished design straight to AR Sports Islamabad on
        WhatsApp for a quote. Price on request — confirmed on WhatsApp.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_420px] lg:items-start">
        {/* Controls */}
        <div id="customizer-steps" className="order-2 scroll-mt-24 space-y-10 lg:order-none">
          {/* 1 — Sport */}
          <div>
            <StepHeading number="1" title="Choose Sport" />
            {unknownSport && (
              <p role="alert" className="mb-3 rounded-md border border-borderline bg-brand-mist px-4 py-3 text-sm text-bodytext">
                We don&apos;t customise &ldquo;{unknownSport}&rdquo; yet — showing{' '}
                {design.sport} instead. Pick a sport below.
              </p>
            )}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SPORTS.map((sport) => {
                const selected = design.sport === sport
                return (
                  <button
                    key={sport}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleSportChange(sport)}
                    className={`rounded-sm border-2 px-4 py-3 font-display text-base font-semibold uppercase tracking-wide transition ${
                      selected
                        ? 'border-primary bg-primary text-white'
                        : 'border-borderline bg-white text-heading hover:border-primary-dark'
                    }`}
                  >
                    {sport}
                  </button>
                )
              })}
            </div>
            {RACKET_SPORTS.includes(design.sport) && (
              <p className="mt-3 text-sm text-muted">
                {design.sport} kits are custom jerseys and shirts. Rackets
                themselves are sold as products in the shop — they aren&apos;t
                customised here.
              </p>
            )}
          </div>

          {/* 2 — Template */}
          <div>
            <StepHeading
              number="2"
              title="Select Template"
              hint="Each template changes the jersey layout, not just the colours."
            />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {TEMPLATES.map((template) => {
                const selected = design.template === template
                return (
                  <button
                    key={template}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => update({ template })}
                    className={`rounded-sm border-2 px-3 py-3 text-center transition ${
                      selected
                        ? 'border-primary bg-primary/5'
                        : 'border-borderline bg-white hover:border-primary-dark'
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 48 64"
                      className="mx-auto block h-16 w-12"
                    >
                      <rect x="4" y="6" width="40" height="54" rx="4" fill={DEFAULT_COLORS.primary} />
                      {template === 'Classic' && (
                        <rect x="4" y="52" width="40" height="8" rx="2" fill={DEFAULT_COLORS.secondary} />
                      )}
                      {template === 'Modern' && (
                        <polygon points="4,34 44,14 44,30 4,50" fill={DEFAULT_COLORS.secondary} />
                      )}
                      {template === 'Performance' && (
                        <g>
                          <rect x="4" y="6" width="7" height="54" fill={DEFAULT_COLORS.accent} />
                          <rect x="37" y="6" width="7" height="54" fill={DEFAULT_COLORS.accent} />
                        </g>
                      )}
                      {template === 'Striped' && (
                        <g fill={DEFAULT_COLORS.secondary}>
                          <rect x="14" y="6" width="5" height="54" />
                          <rect x="24" y="6" width="5" height="54" />
                          <rect x="34" y="6" width="5" height="54" />
                        </g>
                      )}
                      {template === 'Geometric' && (
                        <g>
                          <polygon points="4,26 24,14 44,26 44,34 24,22 4,34" fill={DEFAULT_COLORS.secondary} />
                          <polygon points="4,44 44,38 44,46 4,52" fill={DEFAULT_COLORS.accent} />
                        </g>
                      )}
                    </svg>
                    <span className="mt-2 block font-display text-sm font-semibold uppercase tracking-wide text-heading">
                      {template}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 3 — Colours */}
          <div>
            <StepHeading number="3" title="Customize Colors" />
            <div className="space-y-5 rounded-md border border-borderline p-5">
              {COLOR_LABELS.map(([key, label]) => (
                <ColorPicker
                  key={key}
                  label={label}
                  value={design.colors[key]}
                  onChange={(value) => updateColor(key, value)}
                />
              ))}
              <button
                type="button"
                onClick={resetColors}
                className="rounded-full border border-borderline px-4 py-3 text-sm font-semibold text-heading hover:border-primary hover:text-primary"
              >
                Reset Colors
              </button>
            </div>
          </div>

          {/* 4 — Player information */}
          <div>
            <StepHeading number="4" title="Player Information" />
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-heading">
                  Team Name
                </span>
                <input
                  type="text"
                  value={design.teamName}
                  maxLength={16}
                  onChange={(e) =>
                    update({ teamName: e.target.value.slice(0, 16) })
                  }
                  placeholder="AR SPORTS"
                  className="w-full rounded-sm border border-borderline bg-white px-3 py-2.5 text-heading outline-none focus:border-primary"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-heading">
                  Player Name
                </span>
                <input
                  type="text"
                  value={design.playerName}
                  maxLength={12}
                  onChange={(e) => update({ playerName: e.target.value })}
                  placeholder="e.g. KHAN"
                  className="w-full rounded-sm border border-borderline bg-white px-3 py-2.5 text-heading outline-none focus:border-primary"
                />
                <span className="mt-1 block text-xs text-muted">
                  Max 12 characters
                </span>
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-heading">
                  Player Number
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min="0"
                  max="99"
                  value={numberValue}
                  onChange={(e) => {
                    const raw = e.target.value
                    if (raw === '') return update({ playerNumber: '' })
                    const n = Math.max(0, Math.min(99, Number(raw)))
                    update({ playerNumber: Number.isNaN(n) ? '' : n })
                  }}
                  className="w-full rounded-sm border border-borderline bg-white px-3 py-2.5 text-heading outline-none focus:border-primary"
                />
                <span className="mt-1 block text-xs text-muted">
                  0–99
                </span>
              </label>
            </div>
          </div>

          {/* 5 — Logos */}
          <div>
            <StepHeading
              number="5"
              title="Upload Logos"
              hint="Optional — team logo appears on the chest, sponsor logo below the team name."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <LogoUploader
                key={`team-${resetKey}`}
                label="Team Logo"
                value={design.teamLogoUrl}
                onChange={(url) => update({ teamLogoUrl: url })}
              />
              <LogoUploader
                key={`sponsor-${resetKey}`}
                label="Sponsor Logo"
                value={design.sponsorLogoUrl}
                onChange={(url) => update({ sponsorLogoUrl: url })}
              />
            </div>
          </div>

          {/* 6 — Size & quantity */}
          <div>
            <StepHeading
              number="6"
              title="Size & Quantity"
              hint="Select the sizes you need — confirmed on WhatsApp"
            />
            <div className="flex flex-wrap gap-3" role="group" aria-label="Sizes">
              {SIZES.map((size) => {
                const selected = design.sizes.includes(size)
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleSize(size)}
                    className={`h-12 w-12 rounded-sm border-2 font-display text-lg font-semibold transition ${
                      selected
                        ? 'border-primary bg-primary text-white'
                        : 'border-borderline bg-white text-heading hover:border-primary-dark'
                    }`}
                  >
                    {size}
                  </button>
                )
              })}
            </div>
            <label className="mt-4 block max-w-[160px]">
              <span className="mb-1 block text-sm font-semibold text-heading">
                Quantity
              </span>
              <input
                type="number"
                inputMode="numeric"
                min="1"
                max="999"
                value={design.quantity}
                onChange={(e) =>
                  update({
                    quantity: Math.max(1, Math.min(999, Number(e.target.value) || 1)),
                  })
                }
                className="w-full rounded-sm border border-borderline bg-white px-3 py-2.5 text-heading outline-none focus:border-primary"
              />
            </label>
          </div>

          {/* 7 — Summary + send */}
          <div>
            <StepHeading number="7" title="Send Design Request" />
            <div className="rounded-md border border-borderline bg-brand-mist p-5">
              <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-heading">
                Your Design
              </h3>
              {design.basedOn && (
                <p className="mt-2 text-sm text-bodytext">
                  Based on:{' '}
                  <span className="font-semibold text-heading">
                    {design.basedOn}
                  </span>
                </p>
              )}
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-heading sm:w-28 sm:shrink-0">Sport</dt>
                  <dd className="text-bodytext">{design.sport}</dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-heading sm:w-28 sm:shrink-0">Template</dt>
                  <dd className="text-bodytext">{design.template}</dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-heading sm:w-28 sm:shrink-0">Colours</dt>
                  <dd className="flex flex-wrap gap-2">
                    {COLOR_LABELS.map(([key, label]) => (
                      <span
                        key={key}
                        className="inline-flex items-center gap-1.5 rounded-full border border-borderline bg-white px-2 py-0.5 font-mono text-xs"
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-borderline"
                          style={{ backgroundColor: design.colors[key] }}
                        />
                        {label} {design.colors[key].toUpperCase()}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-heading sm:w-28 sm:shrink-0">Team</dt>
                  <dd className="text-bodytext">
                    {design.teamName || '—'}
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-heading sm:w-28 sm:shrink-0">Player</dt>
                  <dd className="text-bodytext">
                    {design.playerName || '—'}
                    {design.playerNumber !== '' &&
                      ` · #${design.playerNumber}`}
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-heading sm:w-28 sm:shrink-0">Sizes</dt>
                  <dd className="text-bodytext">
                    {design.sizes.length ? design.sizes.join(', ') : 'Not selected'}
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-heading sm:w-28 sm:shrink-0">Quantity</dt>
                  <dd className="text-bodytext">{design.quantity}</dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-heading sm:w-28 sm:shrink-0">Logos</dt>
                  <dd className="text-bodytext">
                    {[
                      design.teamLogoUrl ? 'Team logo' : null,
                      design.sponsorLogoUrl ? 'Sponsor logo' : null,
                    ]
                      .filter(Boolean)
                      .join(', ') || 'None uploaded'}
                  </dd>
                </div>
              </dl>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-5 w-full px-6 py-4 text-lg"
              >
                Send Design Request on WhatsApp
              </a>
              <p className="mt-3 text-center text-xs text-muted">
                Opens WhatsApp — review and press Send. Nothing is saved to a
                server.
              </p>
              <button
                type="button"
                onClick={startOver}
                className="mt-3 w-full rounded-sm border border-borderline px-4 py-3 text-sm font-semibold text-heading hover:border-primary hover:text-primary"
              >
                Start Over
              </button>
            </div>
          </div>
        </div>

        {/* Sticky preview — first on mobile so every change is visible
            while designing; controls follow below with a jump link back. */}
        <div className="order-first lg:order-none lg:sticky lg:top-24">
          {/* The preview is a parallel panel, not an eighth step — so it
              carries the "Preview" label with no step number. */}
          <div className="mb-4">
            <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-heading">
              Preview
            </h2>
          </div>
          <div className="rounded-md border border-borderline bg-white p-4">
            <div className="mb-3 flex gap-2" role="group" aria-label="Preview view">
              {['front', 'back'].map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={`flex-1 rounded-sm border-2 px-4 py-2.5 font-display text-base font-semibold uppercase tracking-wide transition ${
                    view === v
                      ? 'border-primary bg-primary text-white'
                      : 'border-borderline bg-white text-heading hover:border-primary-dark'
                  }`}
                >
                  {v === 'front' ? 'Front' : 'Back'}
                </button>
              ))}
            </div>
            <div ref={previewRef} className="flex justify-center bg-brand-mist py-2">
              <JerseyPreview
                sport={design.sport}
                template={design.template}
                colors={design.colors}
                playerName={design.playerName}
                playerNumber={design.playerNumber}
                teamName={design.teamName}
                teamLogoUrl={design.teamLogoUrl}
                sponsorLogoUrl={design.sponsorLogoUrl}
                view={view}
              />
            </div>
            <button
              type="button"
              onClick={downloadPreview}
              className="btn-dark mt-4 w-full px-4 py-3"
            >
              Download Preview (PNG)
            </button>
            {downloadError && (
              <p role="alert" className="mt-3 text-sm text-brand-red">
                {downloadError}
              </p>
            )}
            <p className="mt-3 text-center text-xs text-muted">
              {design.sport} · {design.template} template ·{' '}
              {view === 'front' ? 'Front view' : 'Back view'}
            </p>
            <a
              href="#customizer-steps"
              className="mt-3 block text-center text-sm font-semibold text-primary hover:underline lg:hidden"
            >
              Jump to the design steps ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Customizer
