import { createFileRoute, Link } from '@tanstack/react-router'
import { SectionHeading } from './index'

export const Route = createFileRoute('/employment')({
  component: EmploymentPage,
})

function EmploymentPage() {
  return (
    <div className="bg-black min-h-screen py-20 px-4">
      {/* Hero */}
      <div className="relative py-16 text-center mb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-950/20 to-transparent" />
        <div className="relative z-10">
          <div className="text-6xl mb-6">💼</div>
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-yellow-700" />
            <span className="font-rajdhani text-sm uppercase tracking-[0.3em] text-yellow-400 font-semibold">Investment Mission</span>
            <div className="h-px w-8 bg-yellow-700" />
          </div>
          <h1 className="font-orbitron text-5xl sm:text-6xl font-black text-white mb-4">
            EMPLOYMENT <span className="text-yellow-400">MISSION</span>
          </h1>
          <div className="font-orbitron text-3xl font-bold text-red-400 glow-red-text mb-4">₹1,50,000 Crore</div>
          <p className="text-gray-400 text-xl font-rajdhani max-w-2xl mx-auto">
            A job is dignity. PDP will create a robust employment ecosystem that reaches every corner of India — from rural villages to tech hubs.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Key Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {employmentAreas.map(area => (
            <div key={area.title} className="card-hover border border-yellow-900/30 bg-yellow-950/10 rounded-xl p-6">
              <div className="text-3xl mb-4">{area.icon}</div>
              <h3 className="font-rajdhani text-xl font-bold text-gray-200 mb-2">{area.title}</h3>
              <div className="font-orbitron text-sm font-bold text-yellow-400 mb-3">{area.investment}</div>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{area.desc}</p>
              <ul className="space-y-1.5">
                {area.points.map(p => (
                  <li key={p} className="flex gap-2 text-xs text-gray-500">
                    <span className="text-yellow-500 mt-0.5">▸</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Impact Stats */}
        <div className="bg-yellow-950/20 border border-yellow-900/30 rounded-xl p-8 mb-20">
          <SectionHeading eyebrow="Expected Impact" title="What This Investment Will Achieve" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            {impactStats.map(s => (
              <div key={s.label} className="text-center">
                <div className="font-orbitron text-3xl font-black text-yellow-400 mb-2">{s.value}</div>
                <div className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-l-4 border-yellow-700/50 pl-8 mb-16">
          <h2 className="font-rajdhani text-3xl font-bold text-gray-100 mb-4">Our Employment Vision</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Unemployment is one of India's most pressing challenges. With millions of youth entering the workforce each year, PDP's Employment Mission creates a comprehensive pipeline — from skill training to job placement, from rural MNREGA-style programs to urban startup ecosystems.
          </p>
          <p className="text-gray-400 leading-relaxed">
            Our ₹1,50,000 crore commitment will generate over 2 crore new jobs, train 5 crore citizens in industry-relevant skills, and create the infrastructure for India's next economic leap.
          </p>
        </div>

        <div className="text-center">
          <Link to="/manifesto" className="inline-flex border border-yellow-700/60 text-yellow-400 hover:text-yellow-300 hover:border-yellow-500 font-rajdhani font-bold uppercase tracking-widest px-8 py-3 rounded transition-all mr-4">
            Back to Manifesto
          </Link>
          <Link to="/join" className="inline-flex bg-yellow-900 hover:bg-yellow-800 text-white font-rajdhani font-bold uppercase tracking-widest px-8 py-3 rounded transition-all">
            Support This Mission
          </Link>
        </div>
      </div>
    </div>
  )
}

const employmentAreas = [
  {
    icon: '🏭',
    title: 'Skill Training Centers',
    investment: '₹35,000 Cr',
    desc: 'State-of-the-art skill training facilities in every district.',
    points: ['District-level ITIs and polytechnics', 'Industry-certified courses', 'Placement support', 'Stipends during training'],
  },
  {
    icon: '🚀',
    title: 'Startup & Small Business',
    investment: '₹30,000 Cr',
    desc: 'Fuel the entrepreneurship ecosystem across the country.',
    points: ['Low-interest startup loans', 'Business incubators', 'MSME support programs', 'Export facilitation'],
  },
  {
    icon: '📋',
    title: 'Apprenticeship Programs',
    investment: '₹20,000 Cr',
    desc: 'Bridge the gap between education and industry through structured apprenticeships.',
    points: ['5 crore apprenticeship seats', 'Industry partnerships', 'Government stipend support', 'Absorption guarantee schemes'],
  },
  {
    icon: '🌾',
    title: 'Rural Employment',
    investment: '₹25,000 Cr',
    desc: 'Create sustainable livelihoods in rural and semi-urban India.',
    points: ['Expanded rural job guarantee', 'Agricultural modernization', 'Village enterprise clusters', 'Women self-help group support'],
  },
  {
    icon: '🏗️',
    title: 'Manufacturing & Technology',
    investment: '₹25,000 Cr',
    desc: "Build India's industrial base and join the global supply chain.",
    points: ['Make-in-India 2.0 push', 'Electronics manufacturing hubs', 'Textile and auto sector support', 'Green energy manufacturing'],
  },
  {
    icon: '💻',
    title: 'Digital Skills & Entrepreneurship',
    investment: '₹15,000 Cr',
    desc: 'Prepare every Indian for the digital economy.',
    points: ['Free coding bootcamps', 'Digital commerce training', 'Freelancer development programs', 'AI and tech literacy for all'],
  },
]

const impactStats = [
  { value: '2Cr+', label: 'New Jobs Created' },
  { value: '5Cr+', label: 'Citizens Skilled' },
  { value: '50L+', label: 'Startups Supported' },
  { value: '1Cr+', label: 'Apprenticeships' },
]
