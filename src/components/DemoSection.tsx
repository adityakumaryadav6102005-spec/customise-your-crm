import { motion } from 'framer-motion'
import { Phone, MessageCircle, Mail, ArrowUpRight, ShieldCheck, Sparkles, Clock } from 'lucide-react'
import { CONTACT } from '../config/contact'
import { DemoForm } from './DemoForm'
import { BrandLogo } from './Navbar'

export function DemoSection() {
  return (
    <section
      id="book-demo"
      className="bg-architectural-grid relative overflow-hidden bg-[#0F172A] py-24 text-white sm:py-32"
    >
      {/* Subtle radial ambient highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[500px] w-[700px] rounded-full bg-radial from-[#0052FF]/22 via-[#D97706]/8 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Conversion Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="mb-6">
              <BrandLogo inverted size="lg" />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#F59E0B] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Book Your Private Walkthrough
            </span>

            <h2 className="mt-5 text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px]">
              Ready to Upgrade Your{' '}
              <span className="font-editorial font-medium text-[#60A5FA] italic">
                Travel Agency?
              </span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              See your own WhatsApp itinerary transformed live inside the AI Studio, inspect the
              3-Tier RBAC workspace, and get your dedicated agency database configured in days.
            </p>

            {/* Big Clickable Direct Contact Options */}
            <div className="mt-8 space-y-3.5">
              <a
                href={CONTACT.phoneHref}
                className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0052FF]/70 hover:bg-white/[0.09]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0052FF] text-white shadow-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                      Call Me Directly
                    </div>
                    <div className="tabular mt-0.5 text-lg font-bold text-white">
                      {CONTACT.phoneDisplay}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>

              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-white/[0.09]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                      Chat on WhatsApp
                    </div>
                    <div className="tabular mt-0.5 text-lg font-bold text-white">
                      {CONTACT.phoneDisplay}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300" />
              </a>

              <a
                href={CONTACT.emailHref}
                className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706]/60 hover:bg-white/[0.09]"
              >
                <div className="flex items-center gap-4 overflow-hidden">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#F59E0B]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                      Email Directly
                    </div>
                    <div className="mt-0.5 truncate text-sm font-bold text-white sm:text-base">
                      {CONTACT.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F59E0B]" />
              </a>
            </div>

            {/* Subtle Reassurance Pills */}
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#60A5FA]" />
                15-min live tailored walkthrough
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Dedicated isolated DB included
              </span>
            </div>
          </motion.div>

          {/* Right Column: Elevated Crisp White Lead Capture Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[28px] border border-white/15 bg-white p-6 text-[#0F172A] shadow-[0_32px_90px_rgba(0,0,0,0.4)] sm:p-9">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-5">
                <div>
                  <h3 className="text-xl font-extrabold tracking-[-0.02em] text-[#0F172A] sm:text-2xl">
                    Book a Free Live Demo
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    Tell us about your agency and we’ll prepare a customized walkthrough.
                  </p>
                </div>
                <span className="rounded-full bg-[#0052FF]/10 px-3 py-1 text-[11px] font-bold text-[#0052FF]">
                  Replies &lt; 2 hrs
                </span>
              </div>

              <DemoForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
