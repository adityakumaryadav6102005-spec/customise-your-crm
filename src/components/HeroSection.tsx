import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Phone,
  ArrowRight,
  Sparkles,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  Activity,
  FileBarChart2,
} from 'lucide-react'
import { CONTACT, assetUrl } from '../config/contact'
import { HERO_SLIDES } from '../data/walkthroughData'

const SLIDE_DURATION_MS = 5500

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isHovered, setIsHovered] = useState(false)

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
  }, [])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }, [])

  useEffect(() => {
    if (!isPlaying || isHovered) return
    const timer = window.setInterval(goNext, SLIDE_DURATION_MS)
    return () => window.clearInterval(timer)
  }, [isPlaying, isHovered, goNext])

  const activeSlide = HERO_SLIDES[activeIndex]

  return (
    <section
      id="top"
      className="bg-light-grid relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-radial from-[#0052FF]/[0.06] via-[#D97706]/[0.03] to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Keynote Header */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white/90 px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#0F172A] uppercase shadow-2xs backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#D97706]" />
            <span>Built Exclusively for Travel Agencies &amp; Tour Operators</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] text-[#0F172A] sm:text-5xl lg:text-[62px]"
          >
            The All-in-One Travel CRM &amp;{' '}
            <span className="font-editorial font-semibold text-[#0052FF] italic">
              AI Itinerary Studio.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Manage leads, calculate exact markup &amp; GST, and turn messy WhatsApp texts into
            luxury proposals &amp; branded PDFs in{' '}
            <span className="tabular font-semibold text-[#0F172A]">10 seconds</span>.
          </motion.p>

          {/* Dual Conversion CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <a
              href="#book-demo"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0F172A] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(15,23,42,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0052FF] hover:shadow-[0_16px_36px_rgba(0,82,255,0.28)] sm:w-auto"
            >
              <span>Book a Free Demo</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href={CONTACT.phoneHref}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#CBD5E1] bg-white px-7 py-3.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0052FF]/40 hover:bg-[#F8F9FA] sm:w-auto"
            >
              <Phone className="h-4 w-4 text-[#0052FF] transition-transform duration-200 group-hover:rotate-6" />
              <span className="tabular">Call Directly: {CONTACT.phoneDisplay}</span>
            </a>
          </motion.div>

          {/* Subtle Trust Micro-Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0052FF]" />
              100% Isolated Private Database
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              Gemini AI Magic Paste
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-[#0052FF]" />
              Full Activity Log &amp; Audit Trail
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileBarChart2 className="h-3.5 w-3.5 text-emerald-600" />
              Automated Daily Reports
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              Server-Side A4 Luxury PDFs
            </span>
          </motion.div>
        </div>

        {/* Interactive Auto-Playing Hero Slideshow */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="mt-14"
        >
          {/* Slide Switcher Controls */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div
              className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-2xs"
              role="tablist"
              aria-label="Live Product Views"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative cursor-pointer overflow-hidden rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? 'bg-[#0F172A] text-white shadow-xs'
                        : 'text-slate-600 hover:bg-[#F8F9FA] hover:text-[#0F172A]'
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <span
                        className={`tabular text-[11px] ${
                          isActive ? 'text-[#D97706]' : 'text-slate-400'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span>{slide.tabLabel}</span>
                    </span>
                    {isActive && isPlaying && !isHovered && (
                      <motion.span
                        key={`progress-${activeIndex}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                        style={{ transformOrigin: 'left' }}
                        className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#0052FF]"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Playback & Arrow Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:text-[#0F172A]"
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{isPlaying ? 'Auto-Play' : 'Paused'}</span>
              </button>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-[#0F172A]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-[#0F172A]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Keynote Stage Frame */}
          <div className="overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-white shadow-[0_28px_80px_rgba(15,23,42,0.09)]">
            {/* Minimalist Window Chrome */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8F9FA]/90 px-5 py-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                </div>
                <img
                  src={assetUrl('images/logo.png')}
                  alt="Customise Your CRM"
                  className="hidden h-5 w-auto object-contain opacity-90 sm:block"
                />
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-[11px] font-medium text-slate-500">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>{activeSlide.badge}</span>
              </div>
              <div className="tabular text-[11px] font-semibold text-slate-400">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
              </div>
            </div>

            {/* Animated Visual Stage + Caption Bar */}
            <div className="grid lg:grid-cols-12">
              <div className="relative flex min-w-0 items-center justify-center overflow-hidden bg-[#F8F9FA] lg:col-span-8">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeSlide.id}
                      src={activeSlide.image}
                      alt={activeSlide.imageAlt}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Narrative Panel inside Stage */}
              <div className="relative z-10 flex min-w-0 flex-col justify-between border-t border-[#E2E8F0] bg-white p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.32 }}
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0052FF]/8 px-3 py-1 text-[11px] font-bold tracking-wide text-[#0052FF] uppercase">
                      <Sparkles className="h-3 w-3" />
                      Live View 0{activeIndex + 1}
                    </span>

                    <h2 className="mt-4 text-xl leading-snug font-bold tracking-[-0.02em] text-[#0F172A] sm:text-2xl">
                      {activeSlide.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {activeSlide.subtitle}
                    </p>

                    <div className="mt-6 space-y-2.5">
                      {activeSlide.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] px-4 py-2.5"
                        >
                          <span className="text-xs font-medium text-slate-500">{metric.label}</span>
                          <span
                            className={`tabular text-xs font-bold ${
                              metric.accent === 'blue'
                                ? 'text-[#0052FF]'
                                : metric.accent === 'gold'
                                  ? 'text-[#D97706]'
                                  : 'text-[#0F172A]'
                            }`}
                          >
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Clickable Indicator Dots + Deep Dive Link */}
                <div className="mt-8 flex items-center justify-between border-t border-[#E2E8F0] pt-5">
                  <div className="flex items-center gap-2">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Show ${s.tabLabel}`}
                        className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                          idx === activeIndex
                            ? 'w-7 bg-[#0052FF]'
                            : 'w-2 bg-slate-300 hover:bg-slate-400'
                        }`}
                      />
                    ))}
                  </div>
                  <a
                    href="#features"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] transition-colors hover:text-[#0052FF]"
                  >
                    <span>Explore all 8 modules</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
