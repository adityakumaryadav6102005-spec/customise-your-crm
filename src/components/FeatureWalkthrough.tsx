import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Play,
  Pause,
  ArrowUpRight,
  Eye,
  Wand2,
  Calculator,
  Layers,
  Activity,
  FileBarChart2,
} from 'lucide-react'
import { FEATURE_MODULES } from '../data/walkthroughData'

interface FeatureWalkthroughProps {
  activeIndex: number
  onChangeIndex: (index: number) => void
  onOpenDemoModal: () => void
}

function RoleScopePreview() {
  const [role, setRole] = useState<'Admin' | 'Team Leader' | 'Sales'>('Admin')

  const roleDetails = {
    Admin: {
      scope: 'Full Agency Visibility',
      items: [
        'Company KPIs & Monthly Revenue Trends',
        'Team Leaderboard & Destination Revenue',
        'Lost Lead Reasons & Full Activity Log',
        'Company Daily Reports & Lead Transfers',
      ],
    },
    'Team Leader': {
      scope: 'Dual Workspace: Personal + Assigned Team',
      items: [
        'My Overview & My Leads (Personal Pipeline)',
        'Team Overview & Scoped Team Leads Only',
        'Team Daily Reports & Coaching Visibility',
        'Exclusive AI Itinerary Studio Access',
      ],
    },
    Sales: {
      scope: 'Strictly Personal Pipeline Only',
      items: [
        'Personal Dashboard & Live Markup Target Ring',
        "Overdue Alerts & Today's Follow-Up Queue",
        'Direct 1-Click WhatsApp Launch (wa.me)',
        'Exclusive AI Itinerary Studio Access',
      ],
    },
  }

  return (
    <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8F9FA] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          <Layers className="h-3.5 w-3.5 text-[#0052FF]" />
          Interactive Role Preview
        </span>
        <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5">
          {(['Admin', 'Team Leader', 'Sales'] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setRole(tier)}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                role === tier
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={role}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-3"
        >
          <div className="text-xs font-bold text-[#0052FF]">{roleDetails[role].scope}</div>
          <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {roleDetails[role].items.map((item) => (
              <li key={item} className="flex items-start gap-1.5 text-xs text-slate-600">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function CostingCalculatorPreview() {
  const [markupPct, setMarkupPct] = useState(14)
  const netCost = 245000
  const markupAmount = Math.round((netCost * markupPct) / 100)
  const subtotal = netCost + markupAmount
  const gstAmount = Math.round(subtotal * 0.05)
  const grandTotal = subtotal + gstAmount

  const formatINR = (num: number) => `₹${num.toLocaleString('en-IN')}`

  return (
    <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8F9FA] p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          <Calculator className="h-3.5 w-3.5 text-[#0052FF]" />
          Live Markup &amp; GST Sandbox
        </span>
        <span className="tabular rounded-full bg-[#0052FF]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0052FF]">
          Markup: {markupPct}%
        </span>
      </div>

      <div className="mt-3">
        <label htmlFor="markup-slider" className="sr-only">
          Adjust agency markup percentage
        </label>
        <input
          id="markup-slider"
          type="range"
          min={6}
          max={25}
          value={markupPct}
          onChange={(e) => setMarkupPct(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#0052FF]"
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-2.5">
          <div className="text-[10px] font-medium text-slate-500">Net Cost</div>
          <div className="tabular mt-0.5 text-xs font-bold text-[#0F172A]">
            {formatINR(netCost)}
          </div>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-2.5">
          <div className="text-[10px] font-medium text-slate-500">Target Markup</div>
          <div className="tabular mt-0.5 text-xs font-bold text-[#D97706]">
            +{formatINR(markupAmount)}
          </div>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-2.5">
          <div className="text-[10px] font-medium text-slate-500">GST (5%)</div>
          <div className="tabular mt-0.5 text-xs font-bold text-slate-700">
            {formatINR(gstAmount)}
          </div>
        </div>
        <div className="rounded-xl bg-[#0F172A] p-2.5 text-white">
          <div className="text-[10px] font-medium text-slate-300">Client Total</div>
          <div className="tabular mt-0.5 text-xs font-bold text-white">
            {formatINR(grandTotal)}
          </div>
        </div>
      </div>
    </div>
  )
}

function AiRewritePreview() {
  const [tone, setTone] = useState<'Luxury' | 'Concise' | 'Family-Friendly'>('Luxury')

  const copyByTone = {
    Luxury:
      'Glide above emerald alpine valleys aboard a first-class panoramic carriage to Lucerne, followed by a private sunset aperitif overlooking Lake Lucerne at your 5-star lakeside suite.',
    Concise:
      'Morning first-class rail transfer to Lucerne. Check in at 5-star lakeside hotel with afternoon leisure walk and private lake cruise at 5:30 PM.',
    'Family-Friendly':
      'Enjoy a scenic panoramic train ride to Lucerne with spacious family seating, easy hotel check-in, and a relaxed sunset boat cruise kids and grandparents will love.',
  }

  return (
    <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8F9FA] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          <Wand2 className="h-3.5 w-3.5 text-[#D97706]" />
          Try AI Tone Rewriter
        </span>
        <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5">
          {(['Luxury', 'Concise', 'Family-Friendly'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTone(t)}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                tone === t
                  ? 'bg-[#0052FF] text-white'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={tone}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="mt-3 rounded-xl border border-[#E2E8F0] bg-white p-3 text-xs leading-relaxed text-slate-700"
        >
          <span className="font-semibold text-[#0F172A]">Day 03 · Swiss Alps: </span>
          {copyByTone[tone]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

function ProposalTrackerPreview() {
  const [stage, setStage] = useState<'sent' | 'viewed' | 'approved'>('viewed')

  const statusMeta = {
    sent: {
      pill: 'Sent via WhatsApp',
      color: 'bg-slate-100 text-slate-700',
      log: 'Proposal link /p/paris-swiss-2026 dispatched at 11:14 AM · Waiting for first open.',
    },
    viewed: {
      pill: 'Viewed · 3 Opens',
      color: 'bg-[#0052FF]/10 text-[#0052FF]',
      log: 'Client opened /p/paris-swiss-2026 on iPhone (3 views · Last seen 2m ago). Status auto-flipped Sent → Viewed.',
    },
    approved: {
      pill: 'Quote Approved',
      color: 'bg-emerald-50 text-emerald-700',
      log: 'Client clicked "Approve Quote" at 4:42 PM. Logged in Activity Trail & ready to convert to Client.',
    },
  }

  return (
    <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8F9FA] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          <Eye className="h-3.5 w-3.5 text-[#0052FF]" />
          Live Client Tracking Preview
        </span>
        <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5">
          {(
            [
              { id: 'sent', label: 'Sent' },
              { id: 'viewed', label: 'Viewed' },
              { id: 'approved', label: 'Approved' },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStage(s.id)}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                stage === s.id
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="mt-3 flex flex-col gap-2 rounded-xl border border-[#E2E8F0] bg-white p-3"
        >
          <span
            className={`w-fit rounded-full px-2.5 py-0.5 text-[11px] font-bold ${statusMeta[stage].color}`}
          >
            {statusMeta[stage].pill}
          </span>
          <p className="text-xs leading-relaxed text-slate-600">{statusMeta[stage].log}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function ActivityLogPreview() {
  const [filter, setFilter] = useState<'all' | 'transfers' | 'remarks' | 'proposals'>('all')

  const entries = [
    {
      type: 'transfers',
      time: '10:12 AM',
      actor: 'Admin',
      badge: 'Lead Transfer',
      badgeColor: 'bg-[#D97706]/12 text-[#B45309]',
      text: 'Transferred "Kapoor Europe Family (6N)" from Riya → Kabir (Europe Specialist).',
    },
    {
      type: 'remarks',
      time: '11:40 AM',
      actor: 'Kabir (Sales)',
      badge: 'Remark Logged',
      badgeColor: 'bg-slate-100 text-slate-700',
      text: 'Client prefers 5-star Lucerne lake view & direct Swiss flight. Costing updated (+14% markup).',
    },
    {
      type: 'proposals',
      time: '02:05 PM',
      actor: 'Client Signal',
      badge: 'Quote Approved',
      badgeColor: 'bg-emerald-50 text-emerald-700',
      text: 'Client approved /p/kapoor-swiss-2026 via floating bar · Stage auto-updated to Won.',
    },
  ] as const

  const filtered = filter === 'all' ? entries : entries.filter((e) => e.type === filter)

  return (
    <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8F9FA] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          <Activity className="h-3.5 w-3.5 text-[#0052FF]" />
          Interactive Activity Log
        </span>
        <div className="inline-flex flex-wrap rounded-lg border border-[#E2E8F0] bg-white p-0.5">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'transfers', label: 'Transfers' },
              { id: 'remarks', label: 'Remarks' },
              { id: 'proposals', label: 'Proposals' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                filter === tab.id
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 space-y-2">
        {filtered.map((item) => (
          <div
            key={item.time}
            className="rounded-xl border border-[#E2E8F0] bg-white p-3 text-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${item.badgeColor}`}>
                  {item.badge}
                </span>
                <span className="font-semibold text-[#0F172A]">{item.actor}</span>
              </div>
              <span className="tabular text-[10px] font-medium text-slate-400">{item.time}</span>
            </div>
            <p className="mt-1.5 leading-relaxed text-slate-600">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function DailyReportPreview() {
  const [scope, setScope] = useState<'company' | 'team'>('company')

  const data = {
    company: {
      title: 'Admin · Company Daily Report (All 12 Reps)',
      stats: [
        { label: 'Calls & Remarks', value: '148' },
        { label: 'Proposals Sent', value: '34' },
        { label: 'Follow-Ups Cleared', value: '62' },
        { label: 'Won Markup', value: '₹4.8L' },
      ],
    },
    team: {
      title: 'Team Leader · Europe Desk Daily Report (4 Reps)',
      stats: [
        { label: 'Calls & Remarks', value: '56' },
        { label: 'Proposals Sent', value: '14' },
        { label: 'Follow-Ups Cleared', value: '27' },
        { label: 'Won Markup', value: '₹2.1L' },
      ],
    },
  }

  return (
    <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8F9FA] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          <FileBarChart2 className="h-3.5 w-3.5 text-[#0052FF]" />
          Daily Report Scope
        </span>
        <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5">
          <button
            type="button"
            onClick={() => setScope('company')}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              scope === 'company'
                ? 'bg-[#0F172A] text-white'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Company Report
          </button>
          <button
            type="button"
            onClick={() => setScope('team')}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              scope === 'team'
                ? 'bg-[#0052FF] text-white'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Team Report
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={scope}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="mt-3"
        >
          <div className="text-xs font-bold text-[#0F172A]">{data[scope].title}</div>
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {data[scope].stats.map((s, idx) => (
              <div
                key={s.label}
                className={`rounded-xl border p-2.5 ${
                  idx === 3
                    ? 'border-[#0F172A] bg-[#0F172A] text-white'
                    : 'border-[#E2E8F0] bg-white text-[#0F172A]'
                }`}
              >
                <div
                  className={`text-[10px] font-medium ${
                    idx === 3 ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {s.label}
                </div>
                <div
                  className={`tabular mt-0.5 text-sm font-extrabold ${
                    idx === 3 ? 'text-[#F59E0B]' : 'text-[#0F172A]'
                  }`}
                >
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function FeatureWalkthrough({
  activeIndex,
  onChangeIndex,
  onOpenDemoModal,
}: FeatureWalkthroughProps) {
  const [autoAdvance, setAutoAdvance] = useState(false)

  useEffect(() => {
    if (!autoAdvance) return
    const timer = window.setInterval(() => {
      onChangeIndex((activeIndex + 1) % FEATURE_MODULES.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [autoAdvance, activeIndex, onChangeIndex])

  const activeModule = FEATURE_MODULES[activeIndex]

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + FEATURE_MODULES.length) % FEATURE_MODULES.length)
  }

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % FEATURE_MODULES.length)
  }

  const totalChapters = String(FEATURE_MODULES.length).padStart(2, '0')

  return (
    <section id="features" className="relative border-b border-[#E2E8F0] bg-white py-24 sm:py-32">
      {/* Secondary anchor alias for AI Studio direct scroll */}
      <div id="ai-studio" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8F9FA] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#0052FF] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              Interactive Product Walkthrough
            </span>
            <h2 className="mt-4 text-3xl leading-[1.12] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[44px]">
              Every Module Engineered for{' '}
              <span className="font-editorial font-semibold text-[#0052FF] italic">
                High-Velocity Travel Teams.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Step through all {FEATURE_MODULES.length} core modules below—including the full{' '}
              <strong className="font-semibold text-[#0F172A]">Activity Log</strong> and automated{' '}
              <strong className="font-semibold text-[#0F172A]">Daily Reports</strong>—and try the
              interactive previews inside the walkthrough.
            </p>
          </div>

          {/* Keynote Controls */}
          <div className="flex items-center gap-2.5 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setAutoAdvance((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                autoAdvance
                  ? 'border-[#0052FF] bg-[#0052FF]/8 text-[#0052FF]'
                  : 'border-[#E2E8F0] bg-[#F8F9FA] text-slate-700 hover:bg-slate-100'
              }`}
            >
              {autoAdvance ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{autoAdvance ? 'Auto-Tour On' : 'Auto-Tour'}</span>
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous feature module"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-[#F8F9FA]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next feature module"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-[#F8F9FA]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Chapter Tab Strip */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="CRM Feature Chapters"
        >
          {FEATURE_MODULES.map((mod, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeIndex(idx)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-[0_10px_24px_rgba(15,23,42,0.14)]'
                    : 'border-[#E2E8F0] bg-[#F8F9FA] text-slate-600 hover:border-slate-300 hover:bg-white hover:text-[#0F172A]'
                }`}
              >
                <span
                  className={`tabular text-[11px] font-bold ${
                    isActive ? 'text-[#D97706]' : 'text-slate-400'
                  }`}
                >
                  {mod.chapter}
                </span>
                <span className="text-xs font-semibold sm:text-[13px]">{mod.shortLabel}</span>
              </button>
            )
          })}
        </div>

        {/* Sticky Split-Screen Keynote Slide */}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Left Column: Detailed Module Narrative + Interactive Mini-Demo */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="tabular rounded-lg bg-[#0F172A] px-2.5 py-1 text-xs font-bold text-white">
                    {activeModule.chapter} / {totalChapters}
                  </span>
                  <span className="rounded-full border border-[#D97706]/30 bg-[#D97706]/8 px-3 py-1 text-[11px] font-bold tracking-wide text-[#B45309] uppercase">
                    {activeModule.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl leading-tight font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-3xl">
                  {activeModule.title}
                </h3>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeModule.summary}
                </p>

                {/* Detailed Feature Breakdown Cards */}
                <div className="mt-6 space-y-3.5">
                  {activeModule.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs transition-colors hover:border-[#0052FF]/30"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0052FF]/10 text-[#0052FF]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <h4 className="text-sm font-bold text-[#0F172A]">{item.title}</h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Contextual Interactive Micro-Widget */}
                {activeModule.interactiveWidget === 'roles' && <RoleScopePreview />}
                {activeModule.interactiveWidget === 'costing' && <CostingCalculatorPreview />}
                {activeModule.interactiveWidget === 'ai-rewrite' && <AiRewritePreview />}
                {activeModule.interactiveWidget === 'proposal-tracker' && (
                  <ProposalTrackerPreview />
                )}
                {activeModule.interactiveWidget === 'activity-log' && <ActivityLogPreview />}
                {activeModule.interactiveWidget === 'daily-report' && <DailyReportPreview />}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Sticky High-Resolution Visual Stage */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="overflow-hidden rounded-[26px] border border-[#E2E8F0] bg-[#F8F9FA] shadow-[0_24px_64px_rgba(15,23,42,0.08)]">
              {/* Sleek SaaS Frame Topbar */}
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-white px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                  <span className="ml-2 hidden rounded-md bg-[#F8F9FA] px-2.5 py-1 text-[11px] font-medium text-slate-500 sm:inline-block">
                    {activeModule.mockupLabel}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8F9FA] px-3 py-1 text-[11px] font-semibold text-[#0F172A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0052FF]" />
                  {activeModule.mockupStatus}
                </span>
              </div>

              {/* Animated High-Res Visual Mockup */}
              <div className="relative aspect-[16/9] overflow-hidden bg-[#F8F9FA]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeModule.id}
                    src={activeModule.image}
                    alt={activeModule.imageAlt}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {/* Feature Tag Bar + Quick Action */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-white px-5 py-4">
                <div className="flex flex-wrap items-center gap-2">
                  {activeModule.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E2E8F0] bg-[#F8F9FA] px-3 py-1 text-[11px] font-semibold text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={onOpenDemoModal}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#0052FF] transition-colors hover:text-[#0F172A]"
                >
                  <span>See live in demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Bottom Progress Dots */}
            <div className="mt-5 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                {FEATURE_MODULES.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onChangeIndex(idx)}
                    aria-label={`Go to module ${m.chapter}: ${m.shortLabel}`}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-8 bg-[#0052FF]'
                        : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-slate-500 transition-colors hover:text-[#0F172A]"
              >
                <span>
                  Next: {FEATURE_MODULES[(activeIndex + 1) % FEATURE_MODULES.length].shortLabel}
                </span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
