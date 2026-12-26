import { motion } from 'framer-motion'
import { Database, Lock, Users, FileSearch, ShieldCheck } from 'lucide-react'
import { assetUrl } from '../config/contact'

const TRUST_CARDS = [
  {
    icon: Database,
    title: 'Dedicated Separate Database',
    description:
      'Every travel agency is provisioned its own isolated database instance—never pooled into a shared multi-tenant leads table.',
    accent: 'text-[#60A5FA]',
    badge: 'Single-Tenant Vault',
  },
  {
    icon: Lock,
    title: 'Zero Outside Access',
    description:
      'Strict network & credential isolation ensures zero cross-agency data exposure. Your client lists, margins, and suppliers stay strictly yours.',
    accent: 'text-[#F59E0B]',
    badge: 'Zero Cross-Leakage',
  },
  {
    icon: Users,
    title: '3-Tier Role Security (Admin / TL / Sales)',
    description:
      'Enforced at the database & query layer: Team Leaders see only their assigned team, and Sales reps see only their own leads.',
    accent: 'text-emerald-400',
    badge: 'Strict RBAC',
  },
  {
    icon: FileSearch,
    title: 'Full Activity Audit Trail',
    description:
      'Every lead transfer, remark, costing edit, and proposal approval is permanently timestamped and attributed inside your agency Audit Log.',
    accent: 'text-sky-300',
    badge: '100% Traceable',
  },
]

export function DataPrivacySection() {
  return (
    <section
      id="privacy"
      className="bg-architectural-grid relative overflow-hidden bg-[#0F172A] py-24 text-white sm:py-32"
    >
      {/* Subtle top and bottom hairline dividers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-radial from-[#0052FF]/20 via-[#D97706]/8 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Two-Column Architecture Narrative + Vault Diagram */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#F59E0B] uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              Data Ownership &amp; Isolation
            </span>

            <h2 className="mt-5 text-3xl leading-[1.12] font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px]">
              Your Leads Belong Only to You.{' '}
              <span className="font-editorial font-medium text-[#60A5FA] italic">
                100% Isolated Database.
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-300">
              Your client database is the crown jewel of your travel agency. Unlike generic
              multi-tenant CRMs that store competing agencies inside the same shared tables,{' '}
              <strong className="font-semibold text-white">
                every agency on Customise Your CRM receives its own completely separate, dedicated
                database instance
              </strong>
              .
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              That means zero shared lead tables, zero cross-agency data exposure, and strict{' '}
              <span className="font-semibold text-slate-200">
                3-Tier Role-Based Access Control (RBAC)
              </span>{' '}
              internally—so Team Leaders only see their assigned team and Sales reps only access
              their own pipeline.
            </p>

            {/* Quick Isolation Status Indicators */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { value: '1:1', label: 'DB per Agency' },
                { value: '0%', label: 'Shared Tables' },
                { value: '3-Tier', label: 'Internal RBAC' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3 backdrop-blur-sm"
                >
                  <div className="tabular text-xl font-bold text-white">{stat.value}</div>
                  <div className="mt-0.5 text-[11px] font-medium text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Private Database Architectural Graphic */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-[26px] border border-white/12 bg-[#0B1120] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]" />
                  <span>Dedicated Agency Vault Topology</span>
                </div>
                <span className="rounded-full border border-[#D97706]/35 bg-[#D97706]/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#F59E0B] uppercase">
                  Air-Gapped Schemas
                </span>
              </div>

              <div className="relative aspect-[16/9] overflow-hidden bg-[#0F172A]">
                <img
                  src={assetUrl('images/private-database-vault.jpg')}
                  alt="Minimalist dark-mode architectural diagram illustrating three completely isolated agency database vaults with zero cross-connections"
                  className="h-full w-full object-cover"
                />
                {/* Subtle bottom architectural labels aligned with the 3 vaults */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/70 to-transparent px-4 pt-10 pb-4">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {['Agency A Vault', 'Your Agency Vault', 'Agency C Vault'].map((vault, i) => (
                      <div
                        key={vault}
                        className={`rounded-xl border px-2 py-1.5 text-[11px] font-semibold backdrop-blur-md ${
                          i === 1
                            ? 'border-[#0052FF]/60 bg-[#0052FF]/20 text-white'
                            : 'border-white/10 bg-white/5 text-slate-300'
                        }`}
                      >
                        <div>{vault}</div>
                        <div className="mt-0.5 text-[10px] font-normal text-slate-400">
                          Isolated DB Instance
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Clean Trust Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_CARDS.map((card, idx) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0B1120]">
                    <Icon className={`h-5 w-5 ${card.accent}`} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-slate-300 uppercase">
                    {card.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
