import { createFileRoute, Link } from '@tanstack/react-router'
import { SectionHeading } from './index'

export const Route = createFileRoute('/manifesto')({
  component: ManifestoPage,
})

function ManifestoPage() {
  return (
    <div className="bg-black min-h-screen py-20 px-4">
      {/* Hero */}
      <div className="relative py-16 text-center mb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-red-700" />
            <span className="font-rajdhani text-sm uppercase tracking-[0.3em] text-red-500 font-semibold">PDP Manifesto</span>
            <div className="h-px w-8 bg-red-700" />
          </div>
          <h1 className="font-orbitron text-5xl sm:text-6xl font-black text-white mb-4">
            OUR <span className="text-red-500">MANIFESTO</span>
          </h1>
          <p className="text-gray-400 text-xl font-rajdhani max-w-2xl mx-auto">
            A clear, actionable roadmap for governance reform, justice, and equal opportunity.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Point 1 */}
        <ManifestoItem
          number="01"
          title="Equal Opportunity & Fair Access"
          color="border-blue-700/50"
          accent="text-blue-400"
        >
          <p className="text-gray-400 leading-relaxed mb-4">
            Every Indian citizen, regardless of caste, religion, gender, or economic background, deserves equal opportunity to access education, employment, healthcare, and government services.
          </p>
          <ul className="space-y-2">
            {[
              'Eliminate systemic barriers to public services',
              'Equal access to quality education for all',
              'Fair hiring practices in public sector employment',
              'Accessible government programs with no discrimination',
              'Special provisions for marginalized communities',
            ].map(item => <ListItem key={item}>{item}</ListItem>)}
          </ul>
        </ManifestoItem>

        {/* Point 2 */}
        <ManifestoItem
          number="02"
          title="Strong Anti-Corruption Reforms"
          color="border-red-700/50"
          accent="text-red-400"
        >
          <p className="text-gray-400 leading-relaxed mb-4">
            Corruption is the cancer of democracy. PDP commits to the most comprehensive anti-corruption framework India has ever seen.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            {antiCorruptionPillars.map(p => (
              <div key={p.title} className="bg-red-950/20 border border-red-900/30 rounded-lg p-4">
                <div className="text-2xl mb-2">{p.icon}</div>
                <h4 className="font-rajdhani font-bold text-gray-300 mb-1">{p.title}</h4>
                <p className="text-gray-500 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </ManifestoItem>

        {/* Point 3 */}
        <ManifestoItem
          number="03"
          title="Stronger Laws & Faster Justice"
          color="border-yellow-700/50"
          accent="text-yellow-400"
        >
          <p className="text-gray-400 leading-relaxed mb-4">
            Justice delayed is justice denied. PDP will overhaul the judicial process to ensure swift, fair, and accessible justice for all citizens.
          </p>
          <ul className="space-y-2">
            {[
              'Dedicated fast-track courts for serious crimes',
              'Strict timelines for case resolution',
              'Stronger penalties for violent crimes and repeat offenders',
              'Victim support and legal aid programs',
              'Digital court systems to reduce backlogs',
              'Mandatory sentencing guidelines for corruption',
            ].map(item => <ListItem key={item}>{item}</ListItem>)}
          </ul>
        </ManifestoItem>

        {/* Point 4 */}
        <ManifestoItem
          number="04"
          title="State Performance Reviews"
          color="border-green-700/50"
          accent="text-green-400"
        >
          <p className="text-gray-400 leading-relaxed mb-4">
            Elected officials must be held accountable for their promises. PDP will introduce India's first performance review framework for state leadership.
          </p>
          <div className="bg-green-950/20 border border-green-900/30 rounded-lg p-6 mt-4">
            <h4 className="font-rajdhani text-lg font-bold text-green-400 mb-3">Performance Framework</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {performanceItems.map(item => (
                <div key={item.title} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                  <div>
                    <div className="font-rajdhani font-bold text-gray-300 text-sm">{item.title}</div>
                    <div className="text-gray-500 text-xs">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ManifestoItem>

        {/* Point 5 */}
        <ManifestoItem
          number="05"
          title="Public Accountability & Citizen Feedback"
          color="border-purple-700/50"
          accent="text-purple-400"
        >
          <p className="text-gray-400 leading-relaxed mb-4">
            Government should serve the people, and the people should have a direct say in how they are governed. PDP will create India's most comprehensive citizen feedback system.
          </p>
          <ul className="space-y-2">
            {[
              'Digital citizen feedback portal for all government services',
              'Mandatory quarterly public reports by all MLAs',
              'Open data initiative for all public spending',
              'Independent ombudsman for citizen complaints',
              'Regular town halls mandated for elected officials',
              'Public satisfaction scores for government departments',
            ].map(item => <ListItem key={item}>{item}</ListItem>)}
          </ul>
        </ManifestoItem>

        {/* Investment Summary */}
        <div className="mt-16 border border-red-900/30 bg-red-950/10 rounded-xl p-8">
          <h2 className="font-orbitron text-2xl font-bold text-white mb-6 text-center">Proposed Investment Plan</h2>
          <div className="space-y-4">
            {investmentItems.map(item => (
              <div key={item.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-red-900/20 pb-4">
                <div>
                  <div className="font-rajdhani font-bold text-gray-200">{item.name}</div>
                  <div className="text-gray-500 text-sm">{item.focus}</div>
                </div>
                <div className="font-orbitron font-bold text-red-400 text-lg">{item.amount}</div>
              </div>
            ))}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
              <div className="font-rajdhani font-bold text-xl text-white">Total Investment</div>
              <div className="font-orbitron font-black text-2xl text-red-500 glow-red-text">₹4,50,000 Crore</div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            to="/join"
            className="inline-flex bg-red-700 hover:bg-red-600 text-white font-rajdhani font-bold text-lg uppercase tracking-widest px-12 py-4 rounded transition-all glow-red"
          >
            Stand With PDP
          </Link>
        </div>
      </div>
    </div>
  )
}

function ManifestoItem({
  number, title, color, accent, children,
}: { number: string; title: string; color: string; accent: string; children: React.ReactNode }) {
  return (
    <div className={`border-l-4 ${color} pl-8 mb-14`}>
      <div className={`font-orbitron text-5xl font-black ${accent} opacity-30 mb-2 leading-none`}>{number}</div>
      <h2 className="font-rajdhani text-3xl font-bold text-gray-100 mb-6">{title}</h2>
      {children}
    </div>
  )
}

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 items-start">
      <div className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2.5 flex-shrink-0" />
      <span className="text-gray-400 text-sm leading-relaxed">{children}</span>
    </li>
  )
}

const antiCorruptionPillars = [
  { icon: '⚡', title: 'Fast-Track Courts', desc: 'Dedicated courts for major corruption cases with mandatory 6-month resolution.' },
  { icon: '🔍', title: 'Transparent Spending', desc: 'All public spending above ₹10 lakh published online in real time.' },
  { icon: '🔒', title: 'Strong Penalties', desc: 'Maximum sentences for corruption based on the value involved and public trust betrayed.' },
]

const performanceItems = [
  { title: 'Quarterly Scorecards', desc: 'Every MLA/CM rated on delivery of promised services' },
  { title: 'Timeline Mandates', desc: 'Measurable deadlines for all public service deliverables' },
  { title: 'Public Reporting', desc: 'Results published in local newspapers and online portals' },
  { title: 'Recall Mechanism', desc: 'Citizens can trigger review if performance is consistently poor' },
]

const investmentItems = [
  { name: 'Education Mission', focus: 'Schools, teachers, digital classrooms, research', amount: '₹2,00,000 Cr' },
  { name: 'Employment Mission', focus: 'Skill centers, startups, rural jobs, manufacturing', amount: '₹1,50,000 Cr' },
  { name: 'Government Hospital Mission', focus: 'Hospitals, doctors, medicines, rural health', amount: '₹1,00,000 Cr' },
]
