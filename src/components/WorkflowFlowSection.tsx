import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileSpreadsheet, Calculator, Sparkles, CheckCircle2, ArrowRight, Clock } from 'lucide-react'
import { WORKFLOW_STEPS } from '../data/walkthroughData'

const STEP_ICONS = [FileSpreadsheet, Calculator, Sparkles, CheckCircle2]

export function WorkflowFlowSection() {
  const [activeStep, setActiveStep] = useState(2)

  return (
    <section
      id="how-it-works"
      className="bg-light-grid relative border-b border-[#E2E8F0] bg-[#F8F9FA] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#0F172A] uppercase shadow-2xs">
            <Clock className="h-3.5 w-3.5 text-[#D97706]" />
            4-Step Operational Flow
          </span>
          <h2 className="mt-4 text-3xl leading-[1.12] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[42px]">
            From Raw WhatsApp Text to{' '}
            <span className="font-editorial font-semibold text-[#0052FF] italic">
              Signed Booking.
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Eliminate copy-paste delays and spreadsheet errors. Your entire sales motion runs on one
            connected luxury rail.
          </p>
        </div>

        {/* Horizontal Animated Step Strip */}
        <div className="relative mt-14">
          {/* Connecting Rail on Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-16 left-16 hidden h-[2px] bg-[#E2E8F0] lg:block"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#0052FF] via-[#0052FF] to-[#D97706]"
              initial={false}
              animate={{ width: `${(activeStep / (WORKFLOW_STEPS.length - 1)) * 100}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx]
              const isActive = idx === activeStep
              const isCompleted = idx < activeStep

              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`group relative flex cursor-pointer flex-col rounded-2xl border p-6 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-[#0052FF] bg-white shadow-[0_18px_45px_rgba(0,82,255,0.10)] -translate-y-1'
                      : 'border-[#E2E8F0] bg-white/90 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? 'border-[#0052FF] bg-[#0052FF] text-white shadow-sm'
                          : isCompleted
                            ? 'border-[#0F172A] bg-[#0F172A] text-white'
                            : 'border-[#E2E8F0] bg-[#F8F9FA] text-[#0F172A]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`tabular rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        isActive
                          ? 'bg-[#0052FF]/10 text-[#0052FF]'
                          : 'bg-[#F8F9FA] text-slate-500'
                      }`}
                    >
                      {item.time}
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="tabular text-xs font-extrabold text-[#D97706]">
                      {item.step}
                    </span>
                    <h3 className="text-base font-bold text-[#0F172A]">{item.title}</h3>
                  </div>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5 text-[11px] font-semibold text-slate-500">
                    <span>{item.detail}</span>
                    {idx < WORKFLOW_STEPS.length - 1 && (
                      <ArrowRight
                        className={`h-3.5 w-3.5 transition-transform ${
                          isActive ? 'translate-x-0.5 text-[#0052FF]' : 'text-slate-300'
                        }`}
                      />
                    )}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Subtle Turnaround Comparison Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white px-6 py-4 shadow-2xs sm:flex-row"
        >
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              10x Faster Proposals
            </span>
            <span className="text-slate-600">
              Average agency turnaround drops from{' '}
              <span className="tabular font-semibold text-slate-400 line-through">45 minutes</span>{' '}
              in Word &amp; Canva to{' '}
              <span className="tabular font-bold text-[#0F172A]">10 seconds</span> in AI Studio.
            </span>
          </div>
          <a
            href="#book-demo"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#0052FF] transition-colors hover:text-[#0F172A]"
          >
            <span>Test with your own WhatsApp text</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
