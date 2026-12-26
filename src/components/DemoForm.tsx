import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Loader2, ArrowRight, MessageCircle, AlertCircle } from 'lucide-react'
import { CONTACT } from '../config/contact'

interface DemoFormProps {
  compact?: boolean
  onSuccessClose?: () => void
}

interface FormState {
  fullName: string
  agencyName: string
  phone: string
  email: string
  teamSize: '1–3' | '4–10' | '10+'
  message: string
}

const INITIAL_STATE: FormState = {
  fullName: '',
  agencyName: '',
  phone: '',
  email: '',
  teamSize: '4–10',
  message: '',
}

export function DemoForm({ compact = false, onSuccessClose }: DemoFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [submittedData, setSubmittedData] = useState<FormState | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    setErrorMsg('')

    try {
      const response = await fetch(CONTACT.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Demo Request — ${form.agencyName} (${form.teamSize} Team)`,
          _template: 'table',
          _captcha: 'false',
          'Full Name': form.fullName,
          'Travel Agency Name': form.agencyName,
          'Phone / WhatsApp': form.phone,
          'Email Address': form.email,
          'Team Size': form.teamSize,
          Message: form.message || 'Requested a personalized CRM & AI Studio walkthrough.',
        }),
      })

      if (!response.ok) {
        throw new Error('Could not send your request right now.')
      }

      setSubmittedData(form)
      setStatus('success')
      setForm(INITIAL_STATE)
    } catch {
      setStatus('error')
      setErrorMsg(
        'Direct submission was interrupted. Please try again or tap WhatsApp below to connect instantly.'
      )
    }
  }

  const buildWhatsAppFollowUp = (data: FormState) => {
    const text = encodeURIComponent(
      `Hi! I just submitted a demo request for Customise Your CRM.\n\nName: ${data.fullName}\nAgency: ${data.agencyName}\nTeam Size: ${data.teamSize}\nPhone: ${data.phone}`
    )
    return `https://wa.me/${CONTACT.whatsappNumber}?text=${text}`
  }

  if (status === 'success' && submittedData) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center py-6 text-center"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-5 text-2xl font-extrabold tracking-[-0.02em] text-[#0F172A]">
          Demo Request Confirmed
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          Thank you, <strong className="text-[#0F172A]">{submittedData.fullName}</strong>. We’ve
          received your walkthrough request for{' '}
          <strong className="text-[#0F172A]">{submittedData.agencyName}</strong> and will reach out
          shortly on <span className="tabular font-semibold">{submittedData.phone}</span>.
        </p>

        <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={buildWhatsAppFollowUp(submittedData)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus('idle')
              onSuccessClose?.()
            }}
            className="cursor-pointer rounded-full border border-[#E2E8F0] bg-[#F8F9FA] px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-100"
          >
            {onSuccessClose ? 'Close Window' : 'Submit Another Request'}
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-4' : 'space-y-5'}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`fullName-${compact ? 'm' : 'p'}`} className="block text-xs font-bold text-[#0F172A]">
            Full Name <span className="text-[#0052FF]">*</span>
          </label>
          <input
            id={`fullName-${compact ? 'm' : 'p'}`}
            type="text"
            required
            placeholder="Aarav Mehta"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0052FF] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={`agencyName-${compact ? 'm' : 'p'}`} className="block text-xs font-bold text-[#0F172A]">
            Travel Agency Name <span className="text-[#0052FF]">*</span>
          </label>
          <input
            id={`agencyName-${compact ? 'm' : 'p'}`}
            type="text"
            required
            placeholder="Vanguard Luxury Holidays"
            value={form.agencyName}
            onChange={(e) => setForm({ ...form, agencyName: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0052FF] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`phone-${compact ? 'm' : 'p'}`} className="block text-xs font-bold text-[#0F172A]">
            Phone / WhatsApp Number <span className="text-[#0052FF]">*</span>
          </label>
          <input
            id={`phone-${compact ? 'm' : 'p'}`}
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="tabular mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0052FF] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={`email-${compact ? 'm' : 'p'}`} className="block text-xs font-bold text-[#0F172A]">
            Email Address <span className="text-[#0052FF]">*</span>
          </label>
          <input
            id={`email-${compact ? 'm' : 'p'}`}
            type="email"
            required
            placeholder="founder@youragency.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0052FF] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Team Size Pill Selector */}
      <div>
        <span className="block text-xs font-bold text-[#0F172A]">
          Team Size <span className="text-[#0052FF]">*</span>
        </span>
        <div className="mt-1.5 grid grid-cols-3 gap-2.5">
          {(['1–3', '4–10', '10+'] as const).map((size) => {
            const selected = form.teamSize === size
            return (
              <button
                key={size}
                type="button"
                onClick={() => setForm({ ...form, teamSize: size })}
                className={`tabular cursor-pointer rounded-xl border py-2.5 text-xs font-bold transition-all ${
                  selected
                    ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-xs'
                    : 'border-[#E2E8F0] bg-[#F8F9FA] text-slate-600 hover:border-slate-300 hover:bg-white'
                }`}
              >
                {size} Members
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <label htmlFor={`message-${compact ? 'm' : 'p'}`} className="block text-xs font-bold text-[#0F172A]">
          Optional Message <span className="font-normal text-slate-400">(Destinations, current workflow, etc.)</span>
        </label>
        <textarea
          id={`message-${compact ? 'm' : 'p'}`}
          rows={compact ? 2 : 3}
          placeholder="We handle Europe & Maldives packages and want faster proposals + clear sales target tracking..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1.5 w-full resize-none rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0052FF] focus:bg-white focus:outline-none"
        />
      </div>

      {status === 'error' && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p>{errorMsg}</p>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 font-bold underline"
            >
              Message on WhatsApp instead
            </a>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(15,23,42,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0052FF] hover:shadow-[0_14px_30px_rgba(0,82,255,0.28)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Scheduling Your Demo...</span>
          </>
        ) : (
          <>
            <span>Request My Personalized Demo</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>

      <p className="text-center text-[11px] text-slate-400">
        Dedicated 1-on-1 product walkthrough · Zero obligation · 100% private agency database
      </p>
    </form>
  )
}
