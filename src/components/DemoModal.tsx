import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles } from 'lucide-react'
import { DemoForm } from './DemoForm'
import { BrandLogo } from './Navbar'

interface DemoModalProps {
  open: boolean
  onClose: () => void
}

export function DemoModal({ open, onClose }: DemoModalProps) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/70 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-[#E2E8F0] bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div>
                <div className="mb-3">
                  <BrandLogo size="sm" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0052FF]/8 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#0052FF] uppercase">
                  <Sparkles className="h-3 w-3 text-[#D97706]" />
                  Live 1-on-1 Walkthrough
                </span>
                <h2
                  id="demo-modal-title"
                  className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-[#0F172A] sm:text-2xl"
                >
                  Book Your Personalized Demo
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close demo dialog"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8F9FA] text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <DemoForm compact onSuccessClose={onClose} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
