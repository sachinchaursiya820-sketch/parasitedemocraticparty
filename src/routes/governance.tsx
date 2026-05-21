import { createFileRoute } from '@tanstack/react-router'
import { SectionHeading } from './index'

export const Route = createFileRoute('/governance')({
  component: GovernancePage,
})

function GovernancePage() {
  return (
    <div className="bg-black min-h-screen py-20 px-4">
      <div className="relative py-16 text-center mb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative z-10">
          <div className="text-6xl mb-6">🏛️</div>
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-red-700" />
            <span className="font-rajdhani text-sm uppercase tracking-[0.3em] text-red-500 font-semibold">PDP Framework</span>
            <div className="h-px w-8 bg-red-700" />
          </div>
          <h1 className="font-orbitron text-5xl sm:text-6xl font-black text-white mb-4">
            GOVERNANCE <span className="text-red-500">FRAMEWORK</span>
          </h1>
          <p className="text-gray-400 text-xl font-rajdhani max-w-2xl mx-auto">
            A radical rethinking of how India is governed — transparent, accountable, and citizen-first.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Pillars */}
        <div className="mb-20">
          <SectionHeading eyebrow="Core Pillars" title="How PDP Will Govern" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {pillars.map((p, i) => (
              <div key={p.title} className="card-hover border border-red-900/30 bg-red-950/10 rounded-xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="font-orbitron text-3xl font-black text-red-900/40">0{i + 1}</div>
                  <div>
                    <div className="text-2xl mb-1">{p.icon}</div>
                    <h3 className="font-rajdhani text-xl font-bold text-gray-200">{p.title}</h3>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{p.desc}</p>
                <ul className="space-y-1.5">
                  {p.actions.map(a => (
                    <li key={a} className="flex gap-2 text-xs text-gray-500">
                      <span className="text-red-500 mt-0.5">▸</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Review System */}
        <div className="border border-red-900/30 bg-red-950/10 rounded-xl p-8 mb-20">
          <SectionHeading eyebrow="Accountability" title="State Performance Review System" />
          <p className="text-gray-400 text-center max-w-2xl mx-auto mt-4 mb-10">
            Every elected official will be evaluated quarterly against defined metrics. Citizens will be able to see exactly how their representatives are performing.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviewMetrics.map(m => (
              <div key={m.metric} className="text-center border border-red-900/20 rounded-lg p-4">
                <div className="text-3xl mb-3">{m.icon}</div>
                <h4 className="font-rajdhani font-bold text-gray-300 mb-2">{m.metric}</h4>
                <p className="text-gray-600 text-xs">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Governance */}
        <div className="mb-20">
          <SectionHeading eyebrow="Digital First" title="e-Governance Initiatives" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {eGovInitiatives.map(item => (
              <div key={item.title} className="card-hover border border-gray-800 rounded-xl p-6 bg-gray-900/20">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-rajdhani text-lg font-bold text-gray-200 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const pillars = [
  {
    icon: '🔍',
    title: 'Radical Transparency',
    desc: 'Every rupee of public money must be traceable and publicly visible.',
    actions: [
      'Real-time public spending dashboard',
      'Mandatory disclosure of all contracts above ₹1 lakh',
      'Open data on all government projects',
      'Whistleblower protection framework',
    ],
  },
  {
    icon: '⚖️',
    title: 'Accountability at Every Level',
    desc: 'From panchayat to Prime Minister, every official answers to the people.',
    actions: [
      'Quarterly performance reviews for all elected officials',
      'Independent audit of all government departments',
      'Citizen recall mechanism for poor-performing MLAs',
      'Mandatory asset disclosure updates every 6 months',
    ],
  },
  {
    icon: '👥',
    title: 'Citizen Participation',
    desc: 'Democracy means the people govern — not just vote every 5 years.',
    actions: [
      'Digital feedback portal for all government services',
      'Mandatory town halls for MLAs',
      'Citizen advisory committees for major projects',
      'Public consultations before major policy decisions',
    ],
  },
  {
    icon: '⚡',
    title: 'Efficient Delivery',
    desc: 'Government services delivered fast, fairly, and without corruption.',
    actions: [
      'Service delivery timelines for all departments',
      'Digital-first service window',
      'Elimination of red tape and unnecessary approvals',
      'Grievance redressal within 30 days',
    ],
  },
]

const reviewMetrics = [
  { icon: '📊', metric: 'Service Delivery Score', desc: 'Rating on timely delivery of government services' },
  { icon: '💰', metric: 'Budget Utilization', desc: 'How effectively allocated funds are used' },
  { icon: '📣', metric: 'Citizen Satisfaction', desc: 'Direct survey data from constituents' },
  { icon: '🎯', metric: 'Promise Fulfillment', desc: 'Track record on election promises' },
]

const eGovInitiatives = [
  { icon: '📱', title: 'Citizen Feedback App', desc: 'A single app for every Indian to rate, report, and engage with their local government.' },
  { icon: '🌐', title: 'Public Spending Portal', desc: 'Real-time dashboard showing every government expenditure, contractor, and project status.' },
  { icon: '📋', title: 'Digital Grievance System', desc: 'File complaints online with guaranteed response within 30 days and escalation if unresolved.' },
  { icon: '🗳️', title: 'e-Participatory Budgeting', desc: 'Citizens vote on how a portion of local budgets are spent in their areas.' },
  { icon: '📡', title: 'Live Legislature Tracking', desc: 'Real-time tracking of how every MLA and MP votes on bills and resolutions.' },
  { icon: '🤖', title: 'AI Audit System', desc: 'Automated detection of irregularities in public procurement and fund utilization.' },
]
