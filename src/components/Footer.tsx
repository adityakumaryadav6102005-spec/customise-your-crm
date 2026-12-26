import { Phone, Mail, MessageCircle } from 'lucide-react'
import { CONTACT } from '../config/contact'
import { BrandLogo } from './Navbar'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B1120] py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <BrandLogo inverted />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              The All-in-One Travel Agency CRM &amp; AI Itinerary Studio—with 100% isolated private
              databases and server-side luxury A4 PDFs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
            <a href="#features" className="transition-colors hover:text-white">
              Features
            </a>
            <a href="#privacy" className="transition-colors hover:text-white">
              Data Privacy
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-white">
              How It Works
            </a>
            <a href="#book-demo" className="transition-colors hover:text-white">
              Book a Demo
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Customise Your CRM. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={CONTACT.phoneHref}
              className="tabular inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#60A5FA]" />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
            <a
              href={CONTACT.emailHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#F59E0B]" />
              <span>{CONTACT.email}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
