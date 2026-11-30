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
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.contact.trim()) next.contact = 'Please enter your WhatsApp number or email address so we can reply to you.'
    if (!form.subject) next.subject = 'Please choose a subject for your enquiry.'
    if (!form.message.trim()) next.message = 'Please write your message before sending.'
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
    `w-full rounded-sm border bg-white px-3 py-3 text-base text-brand outline-none placeholder:text-neutral-400 focus:border-brand-red ${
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
        <span className="mt-4 red-rule" aria-hidden="true" />
      </motion.div>

      {/* Contact cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <article className="card-service group">
          <span className="icon-tile">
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
            className="btn-red mt-4 px-5 py-3.5 text-xs"
          >
            Chat on WhatsApp
          </a>
        </article>

        <article className="card-service group">
          <span className="icon-tile">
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
            className="mt-4 inline-block py-2 font-display text-xs font-semibold uppercase tracking-wider text-brand-red hover:underline"
          >
            Get Directions
          </a>
        </article>

        <article className="card-service group">
          <span className="icon-tile">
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
        <span className="mt-3 red-rule" aria-hidden="true" />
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
          className="btn-black mt-4 gap-2 px-6 py-3"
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
              className="btn-red mt-8 gap-2 px-8"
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
              className="mt-4 inline-block px-3 py-2 text-sm font-semibold text-brand-red hover:underline"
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
                autoComplete="name"
                value={form.name}
                onChange={(e) => setField('name', e.target.value)}
                placeholder="Your name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={inputClass(errors.name)}
              />
              {errors.name && <p id="contact-name-error" className="mt-1.5 text-sm font-medium text-brand-red" role="alert">{errors.name}</p>}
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
                aria-invalid={!!errors.contact}
                aria-describedby={errors.contact ? 'contact-contact-error' : undefined}
                className={inputClass(errors.contact)}
              />
              {errors.contact && <p id="contact-contact-error" className="mt-1.5 text-sm font-medium text-brand-red" role="alert">{errors.contact}</p>}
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
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={inputClass(errors.subject)}
              >
                <option value="">Select a subject</option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.subject && <p id="contact-subject-error" className="mt-1.5 text-sm font-medium text-brand-red" role="alert">{errors.subject}</p>}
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
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`${inputClass(errors.message)} resize-y`}
              />
              {errors.message && <p id="contact-message-error" className="mt-1.5 text-sm font-medium text-brand-red" role="alert">{errors.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="btn-red px-8"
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
        <span className="mt-3 red-rule" aria-hidden="true" />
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
                className="inline-block rounded-sm border border-brand px-5 py-3 font-display text-sm font-semibold uppercase tracking-wider text-brand transition-colors hover:bg-brand hover:text-white"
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
