import { createFileRoute, Link } from '@tanstack/react-router'
import { AntLogo } from './__root'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg scanline-overlay">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/10 to-black" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-red-800/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <div className="flex justify-center mb-8 animate-float">
            <div className="relative">
              <div className="absolute inset-0 bg-red-500/20 rounded-full blur-2xl scale-150" />
              <AntLogo size={120} />
            </div>
          </div>

          <div className="inline-flex items-center gap-3 border border-red-800/60 bg-red-950/30 px-6 py-2 rounded-full mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-red" />
            <span className="font-rajdhani text-sm uppercase tracking-[0.3em] text-red-400 font-semibold">
              Parasite Democratic Party
            </span>
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-red" />
          </div>

          <h1 className="font-orbitron font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none mb-4">
            <span className="block text-white glow-silver-text">POWER TO</span>
            <span className="block text-red-500 glow-red-text">THE PEOPLE</span>
          </h1>

          <h2 className="font-orbitron font-bold text-2xl sm:text-4xl md:text-5xl text-gray-300 glow-silver-text mt-4 mb-8 tracking-widest">
            JUSTICE FOR ALL
          </h2>

          <div className="flex items-center justify-center gap-4 mb-10">
            {['People', 'Justice', 'Education'].map((word, i) => (
              <div key={word} className="flex items-center gap-4">
                <span className="font-rajdhani text-lg sm:text-xl font-bold uppercase tracking-widest text-gray-300">
                  {word}
                </span>
                {i < 2 && <span className="text-red-600 text-xl">•</span>}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-red-700" />
            <span className="font-rajdhani text-gray-400 text-sm uppercase tracking-[0.2em]">
              Led by <span className="font-bold text-gray-200">Sachin Chaurasiya</span>
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-red-700" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/manifesto"
              className="clip-angle bg-red-700 hover:bg-red-600 text-white font-rajdhani font-bold text-lg uppercase tracking-widest px-10 py-4 transition-all glow-red hover:scale-105"
            >
              Our Manifesto
            </Link>
            <Link
              to="/join"
              className="clip-angle-left border border-red-700/60 hover:border-red-500 text-red-400 hover:text-red-300 hover:bg-red-950/40 font-rajdhani font-bold text-lg uppercase tracking-widest px-10 py-4 transition-all"
            >
              Join the Movement
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
          <span className="font-rajdhani text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent" />
        </div>
      </section>

      {/* Total Investment Banner */}
      <section className="bg-red-950/20 border-y border-red-900/30 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-center">
            <div className="font-rajdhani text-gray-400 text-sm uppercase tracking-widest">Total Proposed Investment</div>
            <div className="font-orbitron text-3xl font-bold text-red-400 glow-red-text">₹4,50,000 Crore</div>
            <div className="font-rajdhani text-gray-400 text-sm uppercase tracking-widest">For India's Future</div>
          </div>
        </div>
      </section>

      {/* Mission Cards */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Investment Missions"
          title="Transforming India's Future"
          subtitle="Three pillars of change, backed by committed investment and measurable outcomes."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <MissionCard
            icon="🎓"
            title="Education Mission"
            amount="₹2,00,000 Cr"
            description="Better schools, trained teachers, digital classrooms, scholarships, and skill development for every Indian."
            link="/education"
            color="from-blue-950/40 to-blue-900/10"
            borderColor="border-blue-900/40"
          />
          <MissionCard
            icon="🏥"
            title="Hospital Mission"
            amount="₹1,00,000 Cr"
            description="Upgraded hospitals, more doctors, affordable medicines, and rural healthcare centers across the nation."
            link="/hospital"
            color="from-green-950/40 to-green-900/10"
            borderColor="border-green-900/40"
          />
          <MissionCard
            icon="💼"
            title="Employment Mission"
            amount="₹1,50,000 Cr"
            description="Skill training centers, startup support, apprenticeships, and digital skills for every youth."
            link="/employment"
            color="from-yellow-950/40 to-yellow-900/10"
            borderColor="border-yellow-900/40"
          />
        </div>
      </section>

      {/* Manifesto Highlights */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-red-950/10">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Our Commitments"
            title="Key Manifesto Points"
            subtitle="Bold, actionable reforms that will reshape governance and justice in India."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {manifestoPoints.map((point, i) => (
              <div key={i} className="card-hover border border-red-900/30 bg-red-950/10 rounded-lg p-6 group">
                <div className="font-orbitron text-4xl font-black text-red-900/40 group-hover:text-red-800/60 transition-colors mb-3">
                  0{i + 1}
                </div>
                <h3 className="font-rajdhani text-lg font-bold text-gray-200 mb-2">{point.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/manifesto"
              className="inline-flex items-center gap-2 border border-red-700/60 text-red-400 hover:text-red-300 hover:border-red-500 font-rajdhani font-bold uppercase tracking-widest px-8 py-3 rounded transition-all"
            >
              Read Full Manifesto →
            </Link>
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="flex justify-center mb-6 animate-float">
            <AntLogo size={80} />
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-black text-white mb-4">
            JOIN THE <span className="text-red-500">MOVEMENT</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8 font-rajdhani">
            Be part of the change. Stand with us for a just and equal India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/join"
              className="bg-red-700 hover:bg-red-600 text-white font-rajdhani font-bold text-lg uppercase tracking-widest px-10 py-4 rounded transition-all glow-red"
            >
              Join PDP Now
            </Link>
            <Link
              to="/contact"
              className="border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white font-rajdhani font-bold text-lg uppercase tracking-widest px-10 py-4 rounded transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const manifestoPoints = [
  { title: 'Equal Opportunity', desc: 'Fair access policies ensuring every citizen has equal rights and opportunities regardless of background.' },
  { title: 'Anti-Corruption', desc: 'Fast-track courts, transparent public spending, and strong legal penalties for corrupt officials.' },
  { title: 'Justice Reform', desc: 'Stronger laws and faster justice for serious crimes affecting citizens.' },
  { title: 'State Performance', desc: 'MLAs and CMs evaluated on measurable timelines for delivery of public services.' },
  { title: 'Public Accountability', desc: 'Citizen feedback systems ensuring your voice shapes governance directly.' },
  { title: 'Transparency', desc: 'Open government spending and public reporting on all major infrastructure projects.' },
]

function MissionCard({
  icon, title, amount, description, link, color, borderColor,
}: {
  icon: string; title: string; amount: string; description: string; link: string; color: string; borderColor: string
}) {
  return (
    <Link to={link} className={`card-hover block rounded-xl border ${borderColor} bg-gradient-to-b ${color} p-8 group`}>
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-rajdhani text-xl font-bold text-gray-200 mb-1">{title}</h3>
      <div className="font-orbitron text-lg font-bold text-red-400 mb-3">{amount}</div>
      <p className="text-gray-500 text-sm leading-relaxed mb-4">{description}</p>
      <span className="font-rajdhani text-sm text-gray-500 group-hover:text-red-400 uppercase tracking-wider transition-colors">
        Learn More →
      </span>
    </Link>
  )
}

export function SectionHeading({
  eyebrow, title, subtitle,
}: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center">
      <div className="inline-flex items-center gap-2 mb-4">
        <div className="h-px w-8 bg-red-700" />
        <span className="font-rajdhani text-sm uppercase tracking-[0.3em] text-red-500 font-semibold">{eyebrow}</span>
        <div className="h-px w-8 bg-red-700" />
      </div>
      <h2 className="font-rajdhani text-4xl sm:text-5xl font-bold text-gray-100 mb-4">{title}</h2>
      {subtitle && <p className="text-gray-500 text-lg max-w-2xl mx-auto font-rajdhani">{subtitle}</p>}
    </div>
  )
}
