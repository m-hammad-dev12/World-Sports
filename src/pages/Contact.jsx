import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Clock, MapPin, MessageCircle } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { BUSINESS } from '../data/business.js'
import { buildWhatsAppUrl, contactMessage } from '../utils/whatsapp.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

const MAP_EMBED_URL = `https://www.google.com/maps?q=${BUSINESS.maps.lat},${BUSINESS.maps.lng}&output=embed`
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${BUSINESS.maps.lat},${BUSINESS.maps.lng}`
const WHATSAPP_URL = `https://wa.me/${BUSINESS.whatsappNumber}`

const SUBJECTS = ['Custom Kit', 'Bulk Order', 'Product Enquiry', 'Other']

const EMPTY_FORM = { name: '', contact: '', subject: '', message: '' }

function Contact() {
  useDocumentTitle('Contact Us | AR Sports Islamabad')
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!form.contact.trim()) next.contact = 'Contact (WhatsApp or email) is required.'
    if (!form.subject) next.subject = 'Please select a subject.'
    if (!form.message.trim()) next.message = 'Message is required.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0]
      const el = document.getElementById(`contact-${firstKey}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        el.focus()
      }
      return
    }
    setSubmitted(true)
  }

  const whatsappUrl = buildWhatsAppUrl(contactMessage(form))

  const inputClass = (hasError) =>
    `w-full rounded-sm border bg-white px-3 py-2.5 text-sm text-brand outline-none placeholder:text-neutral-400 focus:border-brand-red ${
      hasError ? 'border-brand-red' : 'border-neutral-300'
    }`

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">
          Get in touch
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-brand sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600">
          Message us on WhatsApp, visit the store, or send an enquiry below — every enquiry is answered on WhatsApp.
        </p>
        <span className="mt-4 block h-0.5 w-12 bg-brand-red" aria-hidden="true" />
      </motion.div>

      {/* Contact cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <article className="border border-neutral-200 bg-white p-6">
          <span className="flex h-12 w-12 items-center justify-center bg-brand text-white">
            <MessageCircle size={22} />
          </span>
          <h2 className="mt-4 font-display text-xl font-semibold uppercase tracking-wide text-brand">
            WhatsApp
          </h2>
          <p className="mt-2 text-neutral-600">{BUSINESS.whatsappDisplay}</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block rounded-sm bg-brand-red px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand"
          >
            Chat on WhatsApp
          </a>
        </article>

        <article className="border border-neutral-200 bg-white p-6">
          <span className="flex h-12 w-12 items-center justify-center bg-brand text-white">
            <MapPin size={22} />
          </span>
          <h2 className="mt-4 font-display text-xl font-semibold uppercase tracking-wide text-brand">
            Visit the store
          </h2>
          <p className="mt-2 text-neutral-600">{BUSINESS.address}</p>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block font-display text-xs font-semibold uppercase tracking-wider text-brand-red hover:underline"
          >
            Get Directions
          </a>
        </article>

        <article className="border border-neutral-200 bg-white p-6">
          <span className="flex h-12 w-12 items-center justify-center bg-brand text-white">
            <Clock size={22} />
          </span>
          <h2 className="mt-4 font-display text-xl font-semibold uppercase tracking-wide text-brand">
            Opening hours
          </h2>
          <p className="mt-2 text-neutral-600">{BUSINESS.hours}</p>
        </article>
      </div>

      {/* Map */}
      <div className="mt-12">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-brand sm:text-3xl">
          Find us
        </h2>
        <span className="mt-3 block h-0.5 w-12 bg-brand-red" aria-hidden="true" />
        <div className="mt-6 border border-neutral-200">
          <iframe
            title="AR Sports Islamabad location"
            src={MAP_EMBED_URL}
            loading="lazy"
            className="h-[380px] w-full border-0"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-sm bg-brand px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-red"
        >
          <MapPin size={16} /> Get Directions
        </a>
      </div>

      {/* Inquiry form */}
      <div className="mt-14">
        <SectionHeading
          eyebrow="Enquiry"
          title="Send an enquiry"
          description="Fill in the form and your message is prepared for WhatsApp — nothing is stored on a server."
        />

        {submitted ? (
          <div
            className="mt-10 border border-brand-red bg-white p-8 text-center sm:p-12"
            role="status"
          >
            <CheckCircle2 size={44} className="mx-auto text-brand-red" />
            <h2 className="mt-4 font-display text-2xl font-semibold uppercase tracking-wide text-brand">
              Your enquiry is ready — press Send in WhatsApp to deliver it.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-neutral-600">
              Your {form.subject.toLowerCase()} enquiry is prepared. Press the button
              below to open WhatsApp and send it to AR Sports.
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
            <button
              type="button"
              onClick={() => {
                setSubmitted(false)
                setForm(EMPTY_FORM)
              }}
              className="mt-4 text-sm font-semibold text-brand-red hover:underline"
            >
              Send another enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block font-display text-sm font-semibold uppercase tracking-wider text-brand"
              >
                Name <span className="text-brand-red">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={(e) => setField('name', e.target.value)}
                placeholder="Your name"
                className={inputClass(errors.name)}
              />
              {errors.name && <p className="mt-1.5 text-sm text-brand-red" role="alert">{errors.name}</p>}
            </div>
            <div>
              <label
                htmlFor="contact-contact"
                className="mb-1.5 block font-display text-sm font-semibold uppercase tracking-wider text-brand"
              >
                Contact (WhatsApp or Email) <span className="text-brand-red">*</span>
              </label>
              <input
                id="contact-contact"
                type="text"
                value={form.contact}
                onChange={(e) => setField('contact', e.target.value)}
                placeholder="WhatsApp number or email"
                className={inputClass(errors.contact)}
              />
              {errors.contact && <p className="mt-1.5 text-sm text-brand-red" role="alert">{errors.contact}</p>}
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-display text-sm font-semibold uppercase tracking-wider text-brand"
              >
                Subject <span className="text-brand-red">*</span>
              </label>
              <select
                id="contact-subject"
                value={form.subject}
                onChange={(e) => setField('subject', e.target.value)}
                className={inputClass(errors.subject)}
              >
                <option value="">Select a subject</option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.subject && <p className="mt-1.5 text-sm text-brand-red" role="alert">{errors.subject}</p>}
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-display text-sm font-semibold uppercase tracking-wider text-brand"
              >
                Message <span className="text-brand-red">*</span>
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => setField('message', e.target.value)}
                placeholder="How can we help?"
                className={`${inputClass(errors.message)} resize-y`}
              />
              {errors.message && <p className="mt-1.5 text-sm text-brand-red" role="alert">{errors.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="rounded-sm bg-brand-red px-8 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand"
              >
                Prepare WhatsApp Message
              </button>
              <p className="mt-4 text-sm text-neutral-500">
                This form opens WhatsApp — nothing is stored on a server.
              </p>
            </div>
          </form>
        )}
      </div>

      {/* Social links */}
      <div className="mt-14">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-brand sm:text-3xl">
          Follow us
        </h2>
        <span className="mt-3 block h-0.5 w-12 bg-brand-red" aria-hidden="true" />
        <ul className="mt-6 flex flex-wrap gap-3">
          {[
            { label: 'Instagram', url: BUSINESS.socials.instagram },
            { label: 'TikTok', url: BUSINESS.socials.tiktok },
            { label: 'Threads', url: BUSINESS.socials.threads },
            { label: 'X', url: BUSINESS.socials.x },
          ].map((s) => (
            <li key={s.label}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-sm border border-brand px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wider text-brand transition-colors hover:bg-brand hover:text-white"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contact
