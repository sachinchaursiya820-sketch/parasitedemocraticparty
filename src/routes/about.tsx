import { createFileRoute } from '@tanstack/react-router'
import { SectionHeading } from './index'
import { AntLogo } from './__root'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <div className="bg-black min-h-screen py-20 px-4">
      {/* Hero */}
      <div className="relative py-20 text-center mb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative z-10">
          <div className="flex justify-center mb-6 animate-float">
            <AntLogo size={100} />
          </div>
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-red-700" />
            <span className="font-rajdhani text-sm uppercase tracking-[0.3em] text-red-500 font-semibold">About the Party</span>
            <div className="h-px w-8 bg-red-700" />
          </div>
          <h1 className="font-orbitron text-5xl sm:text-6xl font-black text-white mb-4">
            PARASITE <span className="text-red-500">DEMOCRATIC</span> PARTY
          </h1>
          <p className="text-gray-400 text-xl font-rajdhani max-w-2xl mx-auto">
            A new political force for the people — challenging the status quo, demanding accountability.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Origin */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <div className="h-1 w-12 bg-red-700 mb-6" />
            <h2 className="font-rajdhani text-4xl font-bold text-gray-100 mb-6">
              Why "Parasite"?
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              The name "Parasite" is a bold statement. Like the parasite in nature that attaches to a host and transforms from within, PDP attaches itself to the corrupt systems of power — not to benefit from them, but to dismantle and reform them from the inside.
            </p>
            <p className="text-gray-400 leading-relaxed mb-4">
              We are the voice of those who have been ignored, exploited, and left behind. We are the thorn in the side of corruption, the challenge to complacency, and the promise of a better future.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Just as a parasite is unstoppable once attached — so too is our commitment to justice and reform.
            </p>
          </div>
          <div className="bg-red-950/20 border border-red-900/30 rounded-xl p-8">
            <div className="font-orbitron text-red-500 text-sm uppercase tracking-widest mb-4">Our Identity</div>
            <div className="space-y-4">
              {[
                { label: 'Party Name', value: 'Parasite Democratic Party (PDP)' },
                { label: 'Abbreviation', value: 'PDP' },
                { label: 'Leader', value: 'Sachin Chaurasiya' },
                { label: 'Tagline', value: 'People • Justice • Education' },
                { label: 'Colors', value: 'Black, Red & Silver' },
                { label: 'Mascot', value: 'The Ant — Symbol of Strength & Teamwork' },
              ].map(item => (
                <div key={item.label} className="flex justify-between items-start border-b border-red-900/20 pb-3">
                  <span className="text-gray-500 font-rajdhani text-sm uppercase tracking-wider">{item.label}</span>
                  <span className="text-gray-200 font-rajdhani font-semibold text-right max-w-xs">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why the Ant? */}
        <div className="bg-gradient-to-r from-red-950/20 to-transparent border border-red-900/30 rounded-xl p-8 mb-20">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-shrink-0 animate-float">
              <AntLogo size={120} />
            </div>
            <div>
              <h2 className="font-rajdhani text-3xl font-bold text-gray-100 mb-4">Why the Ant as Our Mascot?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {antSymbolism.map(item => (
                  <div key={item.trait} className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-red-600 mt-2 flex-shrink-0" />
                    <div>
                      <div className="font-rajdhani font-bold text-gray-300">{item.trait}</div>
                      <div className="text-gray-500 text-sm">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Leader */}
        <div className="mb-20">
          <SectionHeading eyebrow="Leadership" title="Our Leader" />
          <div className="mt-10 max-w-2xl mx-auto">
            <div className="border border-red-900/30 bg-red-950/10 rounded-xl p-8 text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-red-950/60 border-2 border-red-700 flex items-center justify-center">
                <AntLogo size={60} />
              </div>
              <h3 className="font-orbitron text-2xl font-bold text-white mb-2">Sachin Chaurasiya</h3>
              <div className="font-rajdhani text-red-400 uppercase tracking-widest text-sm mb-6">Party Leader & Founder</div>
              <p className="text-gray-400 leading-relaxed">
                Sachin Chaurasiya founded the Parasite Democratic Party with a vision to bring radical, people-first reforms to Indian politics. Driven by a belief that every citizen deserves equal opportunity, justice, and quality education, he has built PDP as a party that truly serves the people — not the powerful.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div>
          <SectionHeading eyebrow="Our Foundation" title="Core Values" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
            {coreValues.map(v => (
              <div key={v.value} className="card-hover border border-red-900/30 bg-red-950/10 rounded-xl p-6 text-center">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-rajdhani text-xl font-bold text-red-400 mb-3">{v.value}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const antSymbolism = [
  { trait: 'Collective Strength', desc: 'Ants work together as one — so do the people of India.' },
  { trait: 'Resilience', desc: 'Ants carry loads 50x their weight — we carry the weight of change.' },
  { trait: 'Organization', desc: 'Ants are highly organized — our governance will be too.' },
  { trait: 'Determination', desc: 'Ants never give up — neither will we in our fight for justice.' },
]

const coreValues = [
  { icon: '⚖️', value: 'Justice', desc: 'Every citizen deserves fair and equal treatment under the law, regardless of status, wealth, or background.' },
  { icon: '🤝', value: 'People First', desc: 'Every policy, every decision, every rupee spent must serve the people — not politicians or corporations.' },
  { icon: '📚', value: 'Education', desc: 'An educated population is the foundation of a strong democracy and a prosperous nation.' },
]
