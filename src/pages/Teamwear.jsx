import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  Building2,
  CheckCircle2,
  FileUp,
  Globe,
  GraduationCap,
  MessageCircle,
  School,
  Target,
  Trophy,
  Users,
  X,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { buildWhatsAppUrl, bulkQuoteMessage } from '../utils/whatsapp.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

const AUDIENCES = [
  { icon: Trophy, label: 'Football Clubs' },
  { icon: Target, label: 'Cricket Teams' },
  { icon: Users, label: 'Sports Academies' },
  { icon: School, label: 'Schools' },
  { icon: GraduationCap, label: 'Colleges' },
  { icon: GraduationCap, label: 'Universities' },
  { icon: Building2, label: 'Corporate Teams' },
  { icon: Users, label: 'Sports Organizations' },
  { icon: Globe, label: 'International Buyers' },
]

const SPORTS = ['Football', 'Cricket', 'Basketball', 'Volleyball', 'Badminton', 'Baseball', 'Other']
const PRODUCT_TYPES = ['Football Kit', 'Cricket Kit', 'Basketball Uniform', 'Volleyball Uniform', 'Tracksuit', 'Training Wear', 'Other']

const EMPTY_FORM = {
  name: '',
  organization: '',
  email: '',
  whatsapp: '',
  country: '',
  sport: '',
  productType: '',
  quantity: '',
  sizeDetails: '',
  requirements: '',
}

const MAX_FILE_BYTES = 2 * 1024 * 1024

function FileUpload({ label, file, onChange, onRemove, error }) {
  const inputRef = useRef(null)
  const [preview, setPreview] = useState(null)

  const handleFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    if (!f.type.startsWith('image/')) {
      // Clear the input so re-selecting the same file fires onChange again.
      e.target.value = ''
      onChange(null, 'Please upload an image file (JPG, PNG or similar).')
      return
    }
    if (f.size > MAX_FILE_BYTES) {
      e.target.value = ''
      onChange(null, 'File must be smaller than 2 MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setPreview(reader.result)
      onChange(f, '')
    }
    reader.onerror = () => {
      // Do not set the file in the parent if it could not be read.
      e.target.value = ''
      onChange(null, 'Could not read that file — please try another image.')
    }
    reader.readAsDataURL(f)
  }

  const handleRemove = () => {
    setPreview(null)
    if (inputRef.current) inputRef.current.value = ''
    onRemove()
  }

  return (
    <div>
      <span className="mb-1.5 block font-display text-sm font-semibold uppercase tracking-wider text-brand">
        {label}
      </span>
      {file && preview ? (
        <div className="flex items-start gap-3 border border-neutral-300 bg-neutral-50 p-3">
          <img src={preview} alt={`${label} preview`} className="h-16 w-16 object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-brand">{file.name}</p>
            <p className="text-xs text-neutral-500">
              {(file.size / 1024).toFixed(0)} KB — image only, under 2 MB
            </p>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            aria-label={`Remove ${label}`}
            className="rounded-sm border border-neutral-300 p-1.5 text-neutral-500 transition-colors hover:border-brand-red hover:text-brand-red"
          >
            <X size={15} />
          </button>
        </div>
      ) : (
        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-neutral-300 bg-white px-4 py-6 text-center transition-colors hover:border-brand-red">
          <FileUp size={22} className="text-neutral-400" />
          <span className="text-sm text-neutral-600">
            Click to upload an image (JPG/PNG, under 2 MB)
          </span>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="sr-only"
          />
        </label>
      )}
      {error && <p className="mt-1.5 text-sm text-brand-red">{error}</p>}
    </div>
  )
}

function Teamwear() {
  useDocumentTitle('Teamwear & Bulk Orders | AR Sports Islamabad')
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [logo, setLogo] = useState(null)
  const [logoError, setLogoError] = useState('')
  const [design, setDesign] = useState(null)
  const [designError, setDesignError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Full name is required.'
    if (!form.organization.trim()) next.organization = 'Organization name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.'
    if (!form.whatsapp.trim()) next.whatsapp = 'WhatsApp number is required.'
    else if (!/^\+?[0-9\s-]{7,}$/.test(form.whatsapp.trim()))
      next.whatsapp = 'Please enter a valid WhatsApp number.'
    if (!form.country.trim()) next.country = 'Country is required.'
    if (!form.sport) next.sport = 'Please select a sport.'
    if (!form.productType) next.productType = 'Please select a product type.'
    const qty = Number(form.quantity)
    if (
      !form.quantity ||
      !Number.isFinite(qty) ||
      !Number.isInteger(qty) ||
      qty <= 0
    )
      next.quantity = 'Estimated quantity must be a whole number greater than 0.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0]
      const el = document.getElementById(`bulk-${firstKey}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        el.focus()
      }
      return
    }
    setSubmitted(true)
    document.getElementById('bulk-success')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const whatsappUrl = buildWhatsAppUrl(
    bulkQuoteMessage(form, {
      logoUploaded: Boolean(logo),
      designUploaded: Boolean(design),
    }),
  )

  const inputClass = (hasError) =>
    `w-full rounded-sm border bg-white px-3 py-2.5 text-sm text-brand outline-none placeholder:text-neutral-400 focus:border-brand-red ${
      hasError ? 'border-brand-red' : 'border-neutral-300'
    }`

  const field = (key, label, required, children) => (
    <div>
      <label
        htmlFor={`bulk-${key}`}
        className="mb-1.5 block font-display text-sm font-semibold uppercase tracking-wider text-brand"
      >
        {label} {required && <span className="text-brand-red">*</span>}
      </label>
      {children}
      {errors[key] && (
        <p className="mt-1.5 text-sm text-brand-red" role="alert">{errors[key]}</p>
      )}
    </div>
  )

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">
          Teamwear — Bulk Orders
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-brand sm:text-4xl">
          Your Team. Your Identity. Our Sportswear.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600">
          Matching kits and teamwear for whole squads — clubs, academies, schools and organizations. Request one bulk quotation for your full order on WhatsApp.
        </p>
        <span className="mt-4 block h-0.5 w-12 bg-brand-red" aria-hidden="true" />
        <a
          href="#bulk-quote-form"
          className="mt-8 inline-flex items-center gap-2 rounded-sm bg-brand-red px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand"
        >
          Request a Bulk Quotation <ArrowDown size={16} />
        </a>
      </motion.div>

      {/* Audience grid */}
      <div className="mt-14">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-brand sm:text-3xl">
          Who we supply
        </h2>
        <span className="mt-3 block h-0.5 w-12 bg-brand-red" aria-hidden="true" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map((a) => (
            <div
              key={a.label}
              className="flex items-center gap-3 border border-neutral-200 bg-white p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-brand text-white">
                <a.icon size={20} />
              </span>
              <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-brand">
                {a.label}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Bulk quotation form */}
      <div id="bulk-quote-form" className="mt-16 scroll-mt-24">
        <SectionHeading
          eyebrow="Bulk Quotation"
          title="Request a bulk quotation"
          description="Fill in the form below. When you submit, your enquiry is prepared for WhatsApp — nothing is stored on a server."
        />

        {submitted ? (
          <div
            id="bulk-success"
            className="mt-10 border border-brand-red bg-white p-8 text-center sm:p-12"
            role="status"
          >
            <CheckCircle2 size={44} className="mx-auto text-brand-red" />
            <h2 className="mt-4 font-display text-2xl font-semibold uppercase tracking-wide text-brand">
              Your enquiry is ready — press Send in WhatsApp to deliver it.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-neutral-600">
              Your bulk quotation request for {form.quantity} × {form.productType} ({form.sport})
              is prepared. Press the button below to open WhatsApp and send it to AR Sports.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-sm bg-brand-red px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand"
            >
              <MessageCircle size={16} /> Send on WhatsApp
            </a>
            <p className="mt-6 text-sm text-neutral-500">
              This form opens WhatsApp — nothing is stored on a server.
            </p>
            {(logo || design) && (
              <p className="mx-auto mt-3 max-w-xl text-sm font-semibold text-brand">
                Remember to attach your uploaded{' '}
                {logo && design ? 'team logo and reference design' : logo ? 'team logo' : 'reference design'}{' '}
                in WhatsApp after it opens — files can&apos;t be sent automatically.
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                setSubmitted(false)
                setForm(EMPTY_FORM)
                setLogo(null)
                setLogoError('')
                setDesign(null)
                setDesignError('')
              }}
              className="mt-4 text-sm font-semibold text-brand-red hover:underline"
            >
              Start a new enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-10 grid gap-6 sm:grid-cols-2">
            {field('name', 'Full Name', true, (
              <input
                id="bulk-name"
                type="text"
                value={form.name}
                onChange={(e) => setField('name', e.target.value)}
                placeholder="Your full name"
                className={inputClass(errors.name)}
              />
            ))}
            {field('organization', 'Organization Name', true, (
              <input
                id="bulk-organization"
                type="text"
                value={form.organization}
                onChange={(e) => setField('organization', e.target.value)}
                placeholder="Club, academy, school or company"
                className={inputClass(errors.organization)}
              />
            ))}
            {field('email', 'Email', true, (
              <input
                id="bulk-email"
                type="email"
                value={form.email}
                onChange={(e) => setField('email', e.target.value)}
                placeholder="Your email address"
                className={inputClass(errors.email)}
              />
            ))}
            {field('whatsapp', 'WhatsApp Number', true, (
              <input
                id="bulk-whatsapp"
                type="tel"
                value={form.whatsapp}
                onChange={(e) => setField('whatsapp', e.target.value)}
                placeholder="+92 3XX XXXXXXX"
                className={inputClass(errors.whatsapp)}
              />
            ))}
            {field('country', 'Country', true, (
              <input
                id="bulk-country"
                type="text"
                value={form.country}
                onChange={(e) => setField('country', e.target.value)}
                placeholder="Pakistan"
                className={inputClass(errors.country)}
              />
            ))}
            {field('sport', 'Sport', true, (
              <select
                id="bulk-sport"
                value={form.sport}
                onChange={(e) => setField('sport', e.target.value)}
                className={inputClass(errors.sport)}
              >
                <option value="">Select a sport</option>
                {SPORTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            ))}
            {field('productType', 'Product Type', true, (
              <select
                id="bulk-productType"
                value={form.productType}
                onChange={(e) => setField('productType', e.target.value)}
                className={inputClass(errors.productType)}
              >
                <option value="">Select a product type</option>
                {PRODUCT_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            ))}
            {field('quantity', 'Estimated Quantity', true, (
              <input
                id="bulk-quantity"
                type="number"
                min="1"
                step="1"
                value={form.quantity}
                onChange={(e) => setField('quantity', e.target.value)}
                placeholder="e.g. 25"
                className={inputClass(errors.quantity)}
              />
            ))}
            {field('sizeDetails', 'Size Details', false, (
              <input
                id="bulk-sizeDetails"
                type="text"
                value={form.sizeDetails}
                onChange={(e) => setField('sizeDetails', e.target.value)}
                placeholder="e.g. 10×M, 8×L"
                className={inputClass(false)}
              />
            ))}
            <div className="sm:col-span-2">
              {field('requirements', 'Custom Design Requirements', false, (
                <textarea
                  id="bulk-requirements"
                  rows={4}
                  value={form.requirements}
                  onChange={(e) => setField('requirements', e.target.value)}
                  placeholder="Colours, names, logos, design ideas…"
                  className={`${inputClass(false)} resize-y`}
                />
              ))}
            </div>
            <FileUpload
              label="Upload Team Logo"
              file={logo}
              error={logoError}
              onChange={(f, err) => {
                setLogo(f)
                setLogoError(err)
              }}
              onRemove={() => {
                setLogo(null)
                setLogoError('')
              }}
            />
            <FileUpload
              label="Upload Reference Design"
              file={design}
              error={designError}
              onChange={(f, err) => {
                setDesign(f)
                setDesignError(err)
              }}
              onRemove={() => {
                setDesign(null)
                setDesignError('')
              }}
            />
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full rounded-sm bg-brand-red px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand sm:w-auto"
              >
                Prepare WhatsApp Enquiry
              </button>
              <p className="mt-4 text-sm text-neutral-500">
                This form opens WhatsApp — nothing is stored on a server.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

export default Teamwear
