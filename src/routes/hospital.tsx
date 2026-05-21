import { createFileRoute, Link } from '@tanstack/react-router'
import { SectionHeading } from './index'

export const Route = createFileRoute('/hospital')({
  component: HospitalPage,
})

function HospitalPage() {
  return (
    <div className="bg-black min-h-screen py-20 px-4">
      {/* Hero */}
      <div className="relative py-16 text-center mb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/20 to-transparent" />
        <div className="relative z-10">
          <div className="text-6xl mb-6">🏥</div>
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-green-700" />
            <span className="font-rajdhani text-sm uppercase tracking-[0.3em] text-green-400 font-semibold">Investment Mission</span>
            <div className="h-px w-8 bg-green-700" />
          </div>
          <h1 className="font-orbitron text-5xl sm:text-6xl font-black text-white mb-4">
            HOSPITAL <span className="text-green-400">MISSION</span>
          </h1>
          <div className="font-orbitron text-3xl font-bold text-red-400 glow-red-text mb-4">₹1,00,000 Crore</div>
          <p className="text-gray-400 text-xl font-rajdhani max-w-2xl mx-auto">
            Every Indian deserves access to quality healthcare. PDP will overhaul India's public health infrastructure from district hospitals to village health centers.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Key Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {hospitalAreas.map(area => (
            <div key={area.title} className="card-hover border border-green-900/30 bg-green-950/10 rounded-xl p-6">
              <div className="text-3xl mb-4">{area.icon}</div>
              <h3 className="font-rajdhani text-xl font-bold text-gray-200 mb-2">{area.title}</h3>
              <div className="font-orbitron text-sm font-bold text-green-400 mb-3">{area.investment}</div>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{area.desc}</p>
              <ul className="space-y-1.5">
                {area.points.map(p => (
                  <li key={p} className="flex gap-2 text-xs text-gray-500">
                    <span className="text-green-500 mt-0.5">▸</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Impact Stats */}
        <div className="bg-green-950/20 border border-green-900/30 rounded-xl p-8 mb-20">
          <SectionHeading eyebrow="Expected Impact" title="What This Investment Will Achieve" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            {impactStats.map(s => (
              <div key={s.label} className="text-center">
                <div className="font-orbitron text-3xl font-black text-green-400 mb-2">{s.value}</div>
                <div className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-l-4 border-green-700/50 pl-8 mb-16">
          <h2 className="font-rajdhani text-3xl font-bold text-gray-100 mb-4">Our Healthcare Vision</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Today, millions of Indians cannot afford medical treatment, and rural areas lack basic healthcare facilities. PDP's Government Hospital Mission is a bold promise: no Indian should suffer or die due to lack of accessible, affordable healthcare.
          </p>
          <p className="text-gray-400 leading-relaxed">
            From upgrading district hospitals with modern equipment to building new primary health centers in every village, our ₹1,00,000 crore commitment will transform the public health landscape and save millions of lives.
          </p>
        </div>

        <div className="text-center">
          <Link to="/manifesto" className="inline-flex border border-green-700/60 text-green-400 hover:text-green-300 hover:border-green-500 font-rajdhani font-bold uppercase tracking-widest px-8 py-3 rounded transition-all mr-4">
            Back to Manifesto
          </Link>
          <Link to="/join" className="inline-flex bg-green-900 hover:bg-green-800 text-white font-rajdhani font-bold uppercase tracking-widest px-8 py-3 rounded transition-all">
            Support This Mission
          </Link>
        </div>
      </div>
    </div>
  )
}

const hospitalAreas = [
  {
    icon: '🏗️',
    title: 'Upgrade Hospitals',
    investment: '₹30,000 Cr',
    desc: 'Modernize existing public hospitals with world-class infrastructure.',
    points: ['Rebuild outdated facilities', 'ICU and emergency wings', 'Modern operation theaters', 'Digital health records'],
  },
  {
    icon: '👨‍⚕️',
    title: 'More Doctors & Nurses',
    investment: '₹25,000 Cr',
    desc: 'Fill critical vacancies and train a new generation of healthcare workers.',
    points: ['2 lakh new doctor positions', '5 lakh nursing roles', 'Rural posting incentives', 'Specialist recruitment'],
  },
  {
    icon: '🔬',
    title: 'Better Medical Equipment',
    investment: '₹20,000 Cr',
    desc: 'Equip every district hospital with modern diagnostic and treatment tools.',
    points: ['MRI and CT scan machines', 'Advanced lab equipment', 'Telemedicine infrastructure', 'Ambulance fleet expansion'],
  },
  {
    icon: '💊',
    title: 'Affordable Medicines',
    investment: '₹10,000 Cr',
    desc: 'Ensure essential medicines are available and affordable for all.',
    points: ['Generic medicine mandate', 'Price controls on essentials', 'Free medicines for BPL families', 'Public pharmacy network'],
  },
  {
    icon: '🌾',
    title: 'Rural Healthcare Centers',
    investment: '₹15,000 Cr',
    desc: 'Build and staff primary health centers in every village.',
    points: ['PHC in every panchayat', 'Resident doctors and nurses', 'Mobile health units', 'Maternal and child health focus'],
  },
]

const impactStats = [
  { value: '50Cr+', label: 'Citizens Served' },
  { value: '2L+', label: 'New Doctors' },
  { value: '5000+', label: 'New PHCs' },
  { value: '100%', label: 'Free Medicine for Poor' },
]
