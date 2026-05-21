import { createFileRoute, Link } from '@tanstack/react-router'
import { SectionHeading } from './index'

export const Route = createFileRoute('/education')({
  component: EducationPage,
})

function EducationPage() {
  return (
    <div className="bg-black min-h-screen py-20 px-4">
      {/* Hero */}
      <div className="relative py-16 text-center mb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-transparent" />
        <div className="relative z-10">
          <div className="text-6xl mb-6">🎓</div>
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-blue-700" />
            <span className="font-rajdhani text-sm uppercase tracking-[0.3em] text-blue-400 font-semibold">Investment Mission</span>
            <div className="h-px w-8 bg-blue-700" />
          </div>
          <h1 className="font-orbitron text-5xl sm:text-6xl font-black text-white mb-4">
            EDUCATION <span className="text-blue-400">MISSION</span>
          </h1>
          <div className="font-orbitron text-3xl font-bold text-red-400 glow-red-text mb-4">₹2,00,000 Crore</div>
          <p className="text-gray-400 text-xl font-rajdhani max-w-2xl mx-auto">
            Education is the most powerful weapon for change. PDP commits to transforming India's education system from the ground up.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Key Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {educationAreas.map(area => (
            <div key={area.title} className="card-hover border border-blue-900/30 bg-blue-950/10 rounded-xl p-6">
              <div className="text-3xl mb-4">{area.icon}</div>
              <h3 className="font-rajdhani text-xl font-bold text-gray-200 mb-2">{area.title}</h3>
              <div className="font-orbitron text-sm font-bold text-blue-400 mb-3">{area.investment}</div>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{area.desc}</p>
              <ul className="space-y-1.5">
                {area.points.map(p => (
                  <li key={p} className="flex gap-2 text-xs text-gray-500">
                    <span className="text-blue-500 mt-0.5">▸</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Impact Stats */}
        <div className="bg-blue-950/20 border border-blue-900/30 rounded-xl p-8 mb-20">
          <SectionHeading eyebrow="Expected Impact" title="What This Investment Will Achieve" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            {impactStats.map(s => (
              <div key={s.label} className="text-center">
                <div className="font-orbitron text-3xl font-black text-blue-400 mb-2">{s.value}</div>
                <div className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Vision */}
        <div className="border-l-4 border-blue-700/50 pl-8 mb-16">
          <h2 className="font-rajdhani text-3xl font-bold text-gray-100 mb-4">Our Education Vision</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            PDP believes that quality education is not a privilege for the few — it is a fundamental right for every Indian child. Our Education Mission aims to close the gap between urban and rural education, modernize teaching methods, and equip every student with the skills needed for the 21st century.
          </p>
          <p className="text-gray-400 leading-relaxed">
            From upgrading school infrastructure in remote villages to funding world-class research institutions, our ₹2,00,000 crore commitment represents the single largest education investment in India's democratic history.
          </p>
        </div>

        <div className="text-center">
          <Link to="/manifesto" className="inline-flex border border-blue-700/60 text-blue-400 hover:text-blue-300 hover:border-blue-500 font-rajdhani font-bold uppercase tracking-widest px-8 py-3 rounded transition-all mr-4">
            Back to Manifesto
          </Link>
          <Link to="/join" className="inline-flex bg-blue-800 hover:bg-blue-700 text-white font-rajdhani font-bold uppercase tracking-widest px-8 py-3 rounded transition-all">
            Support This Mission
          </Link>
        </div>
      </div>
    </div>
  )
}

const educationAreas = [
  {
    icon: '🏫',
    title: 'School Infrastructure',
    investment: '₹50,000 Cr',
    desc: 'Rebuild and modernize school buildings across all districts.',
    points: ['New classrooms in rural areas', 'Libraries and labs', 'Safe drinking water & sanitation', 'Disabled-friendly facilities'],
  },
  {
    icon: '👩‍🏫',
    title: 'Teacher Recruitment & Training',
    investment: '₹40,000 Cr',
    desc: 'Fill teacher vacancies and continuously upskill the existing workforce.',
    points: ['Hire 5 lakh new teachers', 'Competitive salaries', 'Annual training programs', 'Performance-based incentives'],
  },
  {
    icon: '🎒',
    title: 'Scholarships',
    investment: '₹30,000 Cr',
    desc: 'Ensure no student drops out due to financial hardship.',
    points: ['Merit + need-based awards', 'Coverage through higher education', 'Girls education incentives', 'Tribal and rural scholarships'],
  },
  {
    icon: '💻',
    title: 'Digital Classrooms',
    investment: '₹35,000 Cr',
    desc: 'Bring technology into every classroom in India.',
    points: ['Tablets for every student', 'Internet connectivity in schools', 'Digital learning content', 'Teacher tech training'],
  },
  {
    icon: '🔬',
    title: 'Research & Higher Education',
    investment: '₹25,000 Cr',
    desc: 'Build world-class research institutions and universities.',
    points: ['New IITs and IIMs', 'Research grants and fellowships', 'Industry-academia collaboration', 'International exchange programs'],
  },
  {
    icon: '🛠️',
    title: 'Skill Development',
    investment: '₹20,000 Cr',
    desc: 'Vocational training to bridge the gap between education and employment.',
    points: ['Industry-aligned curricula', 'Certified skill programs', 'Apprenticeship tie-ups', 'Digital skills and coding'],
  },
]

const impactStats = [
  { value: '5Cr+', label: 'Students Benefited' },
  { value: '5L+', label: 'New Teachers Hired' },
  { value: '10L+', label: 'Scholarships' },
  { value: '1L+', label: 'Digital Schools' },
]
