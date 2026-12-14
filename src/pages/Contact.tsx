import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, AlertCircle, Send, ChevronDown, ChevronRight } from 'lucide-react'
import { usePageMeta } from '../components/usePageMeta'
import { WhatsAppIcon } from '../components/WhatsAppButton'
import { company, services } from '../data/site'

type Fields = {
  name: string
  company: string
  phone: string
  email: string
  service: string
  details: string
}

const empty: Fields = { name: '', company: '', phone: '', email: '', service: '', details: '' }
const serviceOptions = ['General enquiry', ...services.map((s) => s.title), 'Other']

export default function Contact() {
  usePageMeta(
    'Contact — Mannat Insulation Engineering',
    'Request a quote or consultation for thermal, acoustic, cold insulation or HVAC ducting. Call, email or WhatsApp Mannat Insulation Engineering.',
  )

  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [sent, setSent] = useState(false)

  const update = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = () => {
    const e: Partial<Record<keyof Fields, string>> = {}
    if (!fields.name.trim()) e.name = 'Please enter your name.'
    if (!fields.email.trim()) e.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) e.email = 'Please enter a valid email.'
    if (!fields.phone.trim()) e.phone = 'Please enter your phone number.'
    else if (fields.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a valid phone number.'
    if (!fields.details.trim()) e.details = 'Please tell us a little about your project.'
    return e
  }

  const buildMessage = () => {
    const svc = fields.service || 'General enquiry'
    const body = [
      `Name: ${fields.name}`,
      fields.company ? `Company: ${fields.company}` : null,
      `Phone: ${fields.phone}`,
      `Email: ${fields.email}`,
      `Service required: ${svc}`,
      '',
      'Project details:',
      fields.details,
    ]
      .filter((l) => l !== null)
      .join('\n')
    return { subject: `Website enquiry — ${svc} — ${fields.name}`, body }
  }

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    const { subject, body } = buildMessage()
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const sendWhatsApp = () => {
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    const { body } = buildMessage()
    window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <section className="bg-navy pb-24 pt-36 lg:pb-32 lg:pt-44">
      <div className="container-wide">
        {/* Breadcrumb */}
        <nav className="mb-10 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-metal">
          <Link to="/" className="transition-colors hover:text-orange">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-white/30" />
          <span className="text-white">Contact</span>
        </nav>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Left — editorial intro + details */}
          <div className="lg:col-span-5">
            <div className="eyebrow-row mb-6">
              <span className="rule" />
              <span className="eyebrow">Contact Us</span>
            </div>
            <h1 className="display-xl text-white">
              Let's engineer
              <br />
              your next project.
            </h1>
            <p className="mt-7 max-w-md text-base leading-relaxed text-metal">
              Share a few details about your pipelines, vessels, ducting or equipment and we'll get back
              to you with a tailored insulation proposal.
            </p>

            <dl className="mt-12 space-y-7 border-t border-white/10 pt-10">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-metal">Email</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${company.email}`}
                    className="break-all font-display text-lg font-semibold text-white transition-colors hover:text-orange"
                  >
                    {company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-metal">Call us</dt>
                <dd className="mt-2 flex flex-col gap-1">
                  {company.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, '')}`}
                      className="font-mono text-base text-white transition-colors hover:text-orange"
                    >
                      {p}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="flex flex-wrap gap-x-12 gap-y-7">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-metal">WhatsApp</dt>
                  <dd className="mt-2">
                    <a
                      href={`https://wa.me/${company.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-display text-lg font-semibold text-white transition-colors hover:text-[#25D366]"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      Chat with us
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-metal">Coverage</dt>
                  <dd className="mt-2 font-display text-lg font-semibold text-white">Across India</dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right — form (no container box) */}
          <div className="lg:col-span-6 lg:col-start-7">
            {sent && (
              <div className="mb-8 flex items-start gap-3 border-l-2 border-orange bg-orange/10 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
                <p className="text-sm leading-relaxed text-white">
                  Thanks, {fields.name || 'there'}! Your email app should open with the enquiry ready to
                  send. If it didn't, email us at{' '}
                  <a className="text-orange underline" href={`mailto:${company.email}`}>
                    {company.email}
                  </a>{' '}
                  or use WhatsApp.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                <Field label="Full name" required error={errors.name}>
                  <input
                    className="field-line"
                    value={fields.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </Field>
                <Field label="Company name" error={errors.company}>
                  <input
                    className="field-line"
                    value={fields.company}
                    onChange={(e) => update('company', e.target.value)}
                    placeholder="Company (optional)"
                    autoComplete="organization"
                  />
                </Field>
                <Field label="Phone number" required error={errors.phone}>
                  <input
                    className="field-line"
                    value={fields.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="+91 ..."
                    inputMode="tel"
                    autoComplete="tel"
                  />
                </Field>
                <Field label="Email address" required error={errors.email}>
                  <input
                    className="field-line"
                    value={fields.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="you@company.com"
                    inputMode="email"
                    autoComplete="email"
                  />
                </Field>
              </div>

              <div className="mt-7">
                <Field label="Service required" error={errors.service}>
                  <div className="relative">
                    <select
                      className="field-line pr-8"
                      value={fields.service}
                      onChange={(e) => update('service', e.target.value)}
                    >
                      <option value="" disabled>
                        Select a service…
                      </option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-navy text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-metal" />
                  </div>
                </Field>
              </div>

              <div className="mt-7">
                <Field label="Project details" required error={errors.details}>
                  <textarea
                    className="field-line min-h-[130px] resize-y"
                    value={fields.details}
                    onChange={(e) => update('details', e.target.value)}
                    placeholder="Tell us about the equipment, pipelines or ducting, the media/temperatures involved, and your location."
                  />
                </Field>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button type="submit" className="btn-primary justify-center sm:flex-1">
                  Send Enquiry
                  <Send className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={sendWhatsApp}
                  className="inline-flex items-center justify-center gap-2.5 border border-[#25D366]/50 px-7 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#25D366] transition-colors hover:bg-[#25D366]/10 sm:flex-1"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Send via WhatsApp
                </button>
              </div>

              <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-metal">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-metal" />
                This form opens your own email or WhatsApp app with the details filled in — nothing is
                sent until you press send there.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string
  required?: boolean
  error?: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-metal">
        {label}
        {required && <span className="text-orange"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-orange">{error}</span>}
    </label>
  )
}
