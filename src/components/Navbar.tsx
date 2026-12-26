import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, ArrowRight, Menu, X } from 'lucide-react'
import { CONTACT } from '../config/contact'

interface NavbarProps {
  onOpenDemoModal: () => void
  onSelectAiStudio: () => void
}

export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <a href="#top" className="group inline-flex items-center gap-2.5 focus:outline-none">
      <span
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-[1.03] ${
          inverted
            ? 'border-white/15 bg-white/10 shadow-sm'
            : 'border-[#E2E8F0] bg-[#0F172A] shadow-xs'
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M5.5 12.25L10.25 7.5H18.5L13.75 12.25L18.5 17H10.25L5.5 12.25Z"
            fill="#0052FF"
          />
          <circle cx="18.25" cy="6.25" r="2.1" fill="#D97706" />
        </svg>
      </span>
      <span className="flex items-baseline gap-1 text-[17px] font-bold tracking-[-0.02em]">
        <span className={inverted ? 'text-white' : 'text-[#0F172A]'}>{CONTACT.brandPrefix}</span>
        <span className="text-[#0052FF]">{CONTACT.brandAccent}</span>
        <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#D97706]" />
      </span>
    </a>
  )
}

export function Navbar({ onOpenDemoModal, onSelectAiStudio }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: 'Features', href: '#features', onClick: undefined },
    {
      label: 'AI Itinerary Studio',
      href: '#features',
      onClick: () => {
        onSelectAiStudio()
        setMobileOpen(false)
      },
    },
    { label: 'Data Privacy', href: '#privacy', onClick: undefined },
    { label: 'How It Works', href: '#how-it-works', onClick: undefined },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E2E8F0]/90 bg-white/85 shadow-[0_6px_28px_rgba(15,23,42,0.05)] backdrop-blur-xl'
          : 'border-b border-transparent bg-[#F8F9FA]/75 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={item.onClick}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0F172A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTAs */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition-colors hover:text-[#0052FF]"
          >
            <Phone className="h-3.5 w-3.5 text-[#0052FF]" />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            onClick={onOpenDemoModal}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0052FF] hover:shadow-[0_10px_25px_rgba(0,82,255,0.22)]"
          >
            <span>Book a Demo</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={CONTACT.phoneHref}
            aria-label="Call Now"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A]"
          >
            <Phone className="h-4 w-4 text-[#0052FF]" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#E2E8F0] bg-white/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    item.onClick?.()
                    setMobileOpen(false)
                  }}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#F8F9FA] hover:text-[#0F172A]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-3">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8F9FA] px-4 py-2.5 text-sm font-semibold text-[#0F172A]"
                >
                  <Phone className="h-4 w-4 text-[#0052FF]" />
                  <span>Call {CONTACT.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenDemoModal()
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
