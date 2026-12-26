import { assetUrl } from '../config/contact'

export interface HeroSlide {
  id: string
  tabLabel: string
  badge: string
  title: string
  subtitle: string
  image: string
  imageAlt: string
  metrics: { label: string; value: string; accent?: 'blue' | 'gold' | 'navy' }[]
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'ai-itinerary',
    tabLabel: 'AI Itinerary Builder',
    badge: 'Gemini AI · 10-Second Turnaround',
    title: 'Raw WhatsApp Text → Luxury Proposal Studio',
    subtitle:
      'Paste supplier quotes or messy chats and watch structured day-by-day itineraries, curated photography, and branded layouts assemble automatically.',
    image: assetUrl('images/hero-showcase.jpg'),
    imageAlt:
      'MacBook Pro and iPhone displaying Customise Your CRM AI Itinerary Studio with a Paris & Switzerland proposal',
    metrics: [
      { label: 'Magic Paste Speed', value: '~10 sec', accent: 'blue' },
      { label: 'Photo Engine', value: '2×2 Smart Picker', accent: 'gold' },
      { label: 'Auto-Save', value: 'Offline + Cloud', accent: 'navy' },
    ],
  },
  {
    id: 'kanban-pipeline',
    tabLabel: 'Kanban Sales Pipeline',
    badge: '7-Stage Pipeline & Live Costing',
    title: 'Visual Lead Pipeline with Exact Markup & GST',
    subtitle:
      'Move deals from New to Won across Table or Kanban views while Hotel, Flight, Visa, Markup, and GST sync directly into live sales targets.',
    image: assetUrl('images/pipeline-costing.jpg'),
    imageAlt:
      'Customise Your CRM Kanban sales pipeline paired with itemized Proposal Costing summary card',
    metrics: [
      { label: 'Pipeline Views', value: 'Kanban & Table', accent: 'blue' },
      { label: 'Bulk Import', value: '.xlsx / .csv', accent: 'gold' },
      { label: 'Target Sync', value: 'Live Markup', accent: 'navy' },
    ],
  },
  {
    id: 'client-proposal',
    tabLabel: 'Client Proposal & PDF',
    badge: 'Interactive /p/ Link & Branded A4 PDF',
    title: 'Track Client Views & Capture 1-Click Approvals',
    subtitle:
      'Share an editorial mobile proposal link or zero-clipping server-side A4 PDF. Get instant view counts, timestamps, and 1-click Quote Approvals.',
    image: assetUrl('images/pdf-client-approval.jpg'),
    imageAlt:
      'Printed magazine-style A4 luxury travel itinerary PDF spread beside mobile interactive proposal with Approve Quote bar',
    metrics: [
      { label: 'View Tracking', value: 'Sent → Viewed', accent: 'blue' },
      { label: 'Client Action', value: '1-Click Approve', accent: 'gold' },
      { label: 'PDF Export', value: 'Server-Side A4', accent: 'navy' },
    ],
  },
]

export interface FeatureModule {
  id: string
  chapter: string
  shortLabel: string
  badge: string
  title: string
  summary: string
  image: string
  imageAlt: string
  mockupLabel: string
  mockupStatus: string
  highlights: {
    title: string
    detail: string
  }[]
  tags: string[]
  interactiveWidget?:
    | 'roles'
    | 'costing'
    | 'ai-rewrite'
    | 'proposal-tracker'
    | 'activity-log'
    | 'daily-report'
}

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: 'workspaces',
    chapter: '01',
    shortLabel: '3-Tier Workspaces',
    badge: 'Role-Based Intelligence',
    title: '3-Tier Role-Based Workspaces & Dashboards',
    summary:
      'Every team member logs into a purpose-built command center strictly scoped to their role—from executive company revenue to daily sales calls.',
    image: assetUrl('images/workspace-tiers.jpg'),
    imageAlt:
      'Layered UI cards showing Admin Analytics, Team Leader Dual View, and Sales Rep Target Dashboard',
    mockupLabel: 'workspace.customiseyourcrm.app',
    mockupStatus: 'RBAC Active · 3 Tiers',
    highlights: [
      {
        title: 'Admin Executive Command',
        detail:
          'Company KPIs, Pipeline Funnel, Team Leaderboard, Destination Revenue, Lost Lead Reasons, Monthly Trends, Activity Log, and Company Daily Reports.',
      },
      {
        title: 'Team Leader Dual Workspace',
        detail:
          'Switch seamlessly between personal sales (My Overview, My Leads) and strictly scoped supervisory views (Team Overview, Team Leads, Team Daily Reports).',
      },
      {
        title: 'Sales Rep Daily Cockpit',
        detail:
          "Personal Dashboard with live Target Progress, Overdue Alerts, Today's Tasks, and 1-click direct WhatsApp outreach via wa.me.",
      },
    ],
    tags: ['Admin Analytics', 'TL Dual Scope', 'Sales Target Ring', 'Direct WhatsApp'],
    interactiveWidget: 'roles',
  },
  {
    id: 'pipeline',
    chapter: '02',
    shortLabel: 'Pipeline & Excel Import',
    badge: 'Zero Leads Slipped',
    title: 'Lead Management, Kanban Pipeline & Bulk Excel Import',
    summary:
      'Visualize every enquiry from initial WhatsApp ping to confirmed booking in either high-density Table view or drag-and-drop Kanban columns.',
    image: assetUrl('images/pipeline-costing.jpg'),
    imageAlt:
      'Kanban travel lead board with Hot and Warm priority tags alongside itemized costing card',
    mockupLabel: 'pipeline.customiseyourcrm.app/board',
    mockupStatus: '7 Stages · Auto-Mapped',
    highlights: [
      {
        title: 'Complete 7-Stage Travel Pipeline',
        detail:
          'Track leads cleanly across New → Unqualified → Working → Proposal Sent → Revised Plan → Won → Lost in both Table and Kanban Board views.',
      },
      {
        title: 'Priority Tags, Transfers & Audit Remarks',
        detail:
          'Tag leads Hot, Warm, or Cold; run Admin Lead Transfers with complete ownership history; log Remarks straight to the Activity Log; Convert to Client in 1 click.',
      },
      {
        title: 'Instant Bulk Excel & CSV Import',
        detail:
          'Upload .xlsx or .csv sheets from ad campaigns or exhibitions with intelligent column auto-mapping—onboard hundreds of leads in seconds.',
      },
    ],
    tags: ['Kanban + Table', 'Hot / Warm / Cold', 'Lead Transfer History', 'Bulk .xlsx/.csv'],
  },
  {
    id: 'costing',
    chapter: '03',
    shortLabel: 'Costing & Markup',
    badge: 'Fintech-Grade Margin Control',
    title: 'Built-In Proposal Costing & Live Markup Targets',
    summary:
      'Replace fragile multi-tab Excel calculators with structured itemized costing embedded inside every single lead record.',
    image: assetUrl('images/pipeline-costing.jpg'),
    imageAlt:
      'Itemized travel proposal costing sheet with Hotel, Flight, Transport, Activity, Visa, Markup, and GST totals',
    mockupLabel: 'costing.customiseyourcrm.app/quote',
    mockupStatus: 'Live GST & Margin Sync',
    highlights: [
      {
        title: '6-Category Itemized Travel Costing',
        detail:
          'Break down every package across Hotel, Flight, Transport, Activity, Visa, and Other line items with crystal-clear supplier vs. client visibility.',
      },
      {
        title: 'Automatic Net, Markup, GST & Grand Total',
        detail:
          'Zero formula errors. Net Cost, agency Markup, applicable GST, and final Total Cost recalculate instantaneously on every revision.',
      },
      {
        title: 'Dynamic Monthly Sales Target Sync',
        detail:
          'When a lead flips to Won, its exact verified markup automatically credits that salesperson’s live monthly target—no manual spreadsheets ever again.',
      },
    ],
    tags: ['Hotel · Flight · Visa', 'Auto GST Engine', 'Exact Margin Tracking', 'Target Auto-Sync'],
    interactiveWidget: 'costing',
  },
  {
    id: 'ai-studio',
    chapter: '04',
    shortLabel: 'AI Itinerary Studio',
    badge: 'Sales & TL Exclusive',
    title: 'AI Itinerary Builder & Proposal Studio',
    summary:
      'Turn raw DMC emails or messy WhatsApp itineraries into bespoke, luxury-grade editorial proposals in 10 seconds with Gemini AI.',
    image: assetUrl('images/ai-magic-paste.jpg'),
    imageAlt:
      'AI Magic Paste transforming raw WhatsApp text into structured European itinerary cards with a 2x2 photo picker modal',
    mockupLabel: 'studio.customiseyourcrm.app/magic-paste',
    mockupStatus: 'Gemini AI · Offline Safe',
    highlights: [
      {
        title: 'AI Magic Paste with 4-Step Progress Stepper',
        detail:
          'Paste raw WhatsApp text or supplier quotes → Gemini AI generates luxury Trip Overviews, Day Titles, Descriptions, Transfer Notes, and Hotel Highlights.',
      },
      {
        title: 'Smart Photo Engine & 2×2 Picker',
        detail:
          'Auto-fetches 4 unique high-resolution photos per itinerary card with local caching, live Unsplash search, and custom drag-and-drop uploads.',
      },
      {
        title: 'Per-Field AI Rewrite & Zero-Data-Loss Auto-Save',
        detail:
          'Switch any paragraph between Luxury, Concise, or Family-Friendly tones in 1 click. Instant cloud save plus local offline backup that auto-resyncs when Wi-Fi returns.',
      },
    ],
    tags: ['AI Magic Paste', '2×2 Photo Picker', 'Luxury / Concise Rewrite', 'Offline Auto-Save'],
    interactiveWidget: 'ai-rewrite',
  },
  {
    id: 'proposals-pdf',
    chapter: '05',
    shortLabel: 'Live Proposals & PDFs',
    badge: 'Magazine-Grade Client Experience',
    title: 'Interactive Client Proposals (/p/[slug]) & Luxury PDFs',
    summary:
      'Impress discerning travellers on both mobile web and WhatsApp PDF with editorial typography, transparent payment milestones, and real-time buyer signals.',
    image: assetUrl('images/pdf-client-approval.jpg'),
    imageAlt:
      'Printed luxury A4 itinerary PDF spread alongside mobile interactive proposal displaying Approve Quote action bar',
    mockupLabel: 'proposals.agency.com/p/swiss-alps-2026',
    mockupStatus: 'Viewed · 4 Views · Ready',
    highlights: [
      {
        title: 'Shareable Luxury Web Proposal (/p/[slug])',
        detail:
          'Mobile-ready link featuring full-bleed destination cover, route strip, Trip at a Glance, grouped Handpicked Stays, editable Inclusions/Exclusions, and Payment Policies.',
      },
      {
        title: 'Live View Tracking & 1-Click Client Approval',
        detail:
          'Automatically flips status Sent → Viewed with view counts and timestamps. Floating Approve Quote / Request Changes bar logs client decisions directly in your CRM.',
      },
      {
        title: 'Instant Branded Server-Side A4 PDF',
        detail:
          'Export crisp, zero-clipping server-side pdfkit A4 brochures branded with your agency identity—sized and polished for instant WhatsApp sharing.',
      },
    ],
    tags: ['/p/[slug] Web Link', 'Sent → Viewed Alerts', '1-Click Approval', 'Server-Side A4 PDF'],
    interactiveWidget: 'proposal-tracker',
  },
  {
    id: 'activity-log',
    chapter: '06',
    shortLabel: 'Activity Log',
    badge: 'Complete Accountability',
    title: 'Full Activity Log & Immutable Audit Trail',
    summary:
      'Maintain total operational transparency across your entire agency—every lead remark, transfer, stage change, costing edit, and client approval is captured chronologically.',
    image: assetUrl('images/activity-log.jpg'),
    imageAlt:
      'Chronological Activity Log and Audit Trail showing Lead Transfers, Remarks, Costing Edits, Proposal Views, and Quote Approvals',
    mockupLabel: 'audit.customiseyourcrm.app/activity-log',
    mockupStatus: 'Live Chronological Audit',
    highlights: [
      {
        title: 'Every Lead Action Captured Automatically',
        detail:
          'Stage transitions, sales remarks, priority changes, costing & markup updates, and client conversions are logged automatically with exact timestamps and user attribution.',
      },
      {
        title: 'Lead Transfer Ownership History',
        detail:
          'Whenever an Admin transfers a lead between executives, the complete before-and-after ownership chain and transfer reason stay permanently auditable.',
      },
      {
        title: 'Proposal Opens & 1-Click Client Approvals Logged',
        detail:
          'See client-side events alongside team activity—every /p/[slug] view, revision request, and Quote Approval writes directly into the lead’s unified timeline.',
      },
    ],
    tags: ['Immutable Audit Trail', 'Remarks History', 'Lead Transfer Log', 'Client Event Sync'],
    interactiveWidget: 'activity-log',
  },
  {
    id: 'daily-reports',
    chapter: '07',
    shortLabel: 'Daily Reports',
    badge: 'Admin & Team Leader',
    title: 'Automated Daily Reports (Company & Team Scope)',
    summary:
      'Eliminate end-of-day Excel check-ins and WhatsApp status chases. Admins and Team Leaders get live, role-scoped daily scorecards automatically generated from real CRM activity.',
    image: assetUrl('images/daily-reports.jpg'),
    imageAlt:
      'Executive Daily Reports dashboard with Company Report and Team Report toggle, KPI summary tiles, and per-rep performance breakdown',
    mockupLabel: 'reports.customiseyourcrm.app/daily',
    mockupStatus: 'Auto-Compiled · Live',
    highlights: [
      {
        title: 'Admin Company Daily Reports',
        detail:
          'Inspect agency-wide daily output across every team and rep: new leads touched, follow-ups completed, proposals dispatched, revisions sent, and deals won.',
      },
      {
        title: 'Strictly Scoped Team Leader Daily Reports',
        detail:
          'Team Leaders monitor daily execution exclusively for their assigned team members—spotting stalled enquiries and coaching opportunities before the day ends.',
      },
      {
        title: 'Zero Manual Reporting Overhead',
        detail:
          'Every call remark, task completion, quote send, and won markup feeds the Daily Report in real time—giving leadership accurate numbers without slowing down sales.',
      },
    ],
    tags: ['Company Daily Report', 'TL Team Daily Report', 'Rep Scorecards', 'Zero Manual Sheets'],
    interactiveWidget: 'daily-report',
  },
  {
    id: 'tasks-analytics',
    chapter: '08',
    shortLabel: 'Follow-Ups & Targets',
    badge: 'Disciplined Daily Execution',
    title: 'Follow-Ups, Lead-Linked Tasks & Target Management',
    summary:
      'Keep every travel consultant focused on high-intent callbacks while leadership tracks monthly targets, destination trends, and lost-lead insights.',
    image: assetUrl('images/hero-showcase.jpg'),
    imageAlt:
      'Travel CRM workspace highlighting lead-linked tasks, overdue follow-up alerts, and monthly sales target management',
    mockupLabel: 'tasks.customiseyourcrm.app/queue',
    mockupStatus: 'Overdue Alerts Active',
    highlights: [
      {
        title: 'Lead-Linked Follow-Up Queues',
        detail:
          'Every call, quote follow-up, and payment milestone links directly to its lead—filtered cleanly across Today, Upcoming, Overdue, and Completed.',
      },
      {
        title: 'Monthly Target Management per Executive',
        detail:
          'Set and adjust monthly markup targets per salesperson while live progress rings update automatically whenever leads close Won.',
      },
      {
        title: 'Destination Revenue & Lost-Lead Reason Analytics',
        detail:
          'Identify your highest-margin destinations and understand exact lost-lead reasons so your team sharpens pricing and conversion rates every month.',
      },
    ],
    tags: ['Today / Overdue Queue', 'Target Management', 'Destination Revenue', 'Lost-Reason Insights'],
  },
]

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Import or Add Lead',
    time: '5 sec',
    description:
      'Capture a new enquiry manually or bulk-import .xlsx/.csv sheets with auto-mapping, priority tags, and instant rep assignment.',
    detail: 'Table & Kanban ready · Zero duplicates',
  },
  {
    step: '02',
    title: 'Calculate Markup & GST',
    time: '15 sec',
    description:
      'Enter Hotel, Flight, Transport, Activity, and Visa net costs. Margin, GST, and client grand totals compute live and tie to rep targets.',
    detail: 'Auto-synced with monthly targets',
  },
  {
    step: '03',
    title: 'Paste Text into AI Studio',
    time: '10 sec',
    description:
      'Drop raw WhatsApp supplier text into AI Magic Paste. Gemini builds luxury day-by-day copy, pairs 2×2 curated photos, and auto-saves.',
    detail: 'Luxury · Concise · Family-Friendly',
  },
  {
    step: '04',
    title: 'Track Views, Logs & Close',
    time: '1 click',
    description:
      'Send the /p/ link or A4 PDF on WhatsApp. Every open, approval, remark, and closing feeds your Activity Log & Daily Reports live.',
    detail: 'Instant CRM approval & Daily Report sync',
  },
]
