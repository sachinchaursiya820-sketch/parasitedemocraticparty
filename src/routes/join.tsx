import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { AntLogo } from './__root'

export const Route = createFileRoute('/join')({
  component: JoinPage,
})

function JoinPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', state: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-black min-h-screen py-20 px-4">
      {/* Hero */}
      <div className="relative py-16 text-center mb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 to-transparent" />
        <div className="relative z-10">
          <div className="flex justify-center mb-6 animate-float">
            <AntLogo size={100} />
          </div>
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-red-700" />
            <span className="font-rajdhani text-sm uppercase tracking-[0.3em] text-red-500 font-semibold">Be the Change</span>
            <div className="h-px w-8 bg-red-700" />
          </div>
          <h1 className="font-orbitron text-5xl sm:text-6xl font-black text-white mb-4">
            JOIN <span className="text-red-500">PDP</span>
          </h1>
          <p className="text-gray-400 text-xl font-rajdhani max-w-2xl mx-auto">
            Become part of a movement that is fighting for justice, equality, and a better India. Together, we are unstoppable.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Benefits */}
          <div>
            <h2 className="font-rajdhani text-3xl font-bold text-gray-100 mb-8">Why Join PDP?</h2>
            <div className="space-y-4 mb-10">
              {benefits.map(b => (
                <div key={b.title} className="flex gap-4 p-4 border border-red-900/20 rounded-lg bg-red-950/5">
                  <div className="text-2xl flex-shrink-0">{b.icon}</div>
                  <div>
                    <h3 className="font-rajdhani font-bold text-gray-200 mb-1">{b.title}</h3>
                    <p className="text-gray-500 text-sm">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tagline callout */}
            <div className="border border-red-800/40 bg-red-950/20 rounded-xl p-6 text-center">
              <div className="flex justify-center mb-4">
                <AntLogo size={60} />
              </div>
              <div className="font-orbitron text-xl font-bold text-red-400 mb-2">PDP</div>
              <div className="font-rajdhani text-lg text-gray-300 tracking-widest">
                People • Justice • Education
              </div>
              <div className="mt-4 text-gray-500 text-sm font-rajdhani">
                Led by Sachin Chaurasiya
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {submitted ? (
              <div className="border border-red-700/50 bg-red-950/20 rounded-xl p-10 text-center h-full flex flex-col items-center justify-center">
                <div className="text-5xl mb-4">✊</div>
                <h2 className="font-orbitron text-2xl font-bold text-white mb-4">Welcome to PDP!</h2>
                <p className="text-gray-400 font-rajdhani leading-relaxed">
                  Thank you for joining the movement. A representative from PDP will contact you soon. Together, we will build a just India.
                </p>
                <div className="mt-6 font-rajdhani text-red-400 font-bold uppercase tracking-widest">
                  People • Justice • Education
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="border border-red-900/30 bg-red-950/5 rounded-xl p-8">
                <h2 className="font-rajdhani text-2xl font-bold text-gray-100 mb-6">Member Registration</h2>
                <div className="space-y-4">
                  <div>
                    <label className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider block mb-1.5">Full Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-black border border-red-900/40 hover:border-red-800/60 focus:border-red-600 text-gray-300 px-4 py-3 rounded font-rajdhani focus:outline-none transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider block mb-1.5">Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-black border border-red-900/40 hover:border-red-800/60 focus:border-red-600 text-gray-300 px-4 py-3 rounded font-rajdhani focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider block mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-black border border-red-900/40 hover:border-red-800/60 focus:border-red-600 text-gray-300 px-4 py-3 rounded font-rajdhani focus:outline-none transition-colors"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider block mb-1.5">State *</label>
                    <select
                      required
                      value={form.state}
                      onChange={e => setForm({ ...form, state: e.target.value })}
                      className="w-full bg-black border border-red-900/40 hover:border-red-800/60 focus:border-red-600 text-gray-300 px-4 py-3 rounded font-rajdhani focus:outline-none transition-colors"
                    >
                      <option value="">Select your state</option>
                      {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider block mb-1.5">Why do you want to join?</label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      rows={3}
                      className="w-full bg-black border border-red-900/40 hover:border-red-800/60 focus:border-red-600 text-gray-300 px-4 py-3 rounded font-rajdhani focus:outline-none transition-colors resize-none"
                      placeholder="Tell us your motivation..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-red-700 hover:bg-red-600 text-white font-rajdhani font-bold text-lg uppercase tracking-widest py-4 rounded transition-all glow-red"
                  >
                    Join the Movement
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const benefits = [
  { icon: '🗳️', title: 'Have a Real Voice', desc: 'Your opinions shape PDP policy. Members vote on party positions and key decisions.' },
  { icon: '🤝', title: 'Build a Network', desc: 'Connect with thousands of like-minded citizens committed to a better India.' },
  { icon: '📚', title: 'Access to Resources', desc: 'Training, workshops, and materials to help you advocate in your community.' },
  { icon: '🚀', title: 'Career Opportunities', desc: 'Be part of a growing political movement with opportunities for leadership roles.' },
  { icon: '🌍', title: 'Real Impact', desc: 'PDP members are on the ground making change happen in every district.' },
]

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh',
]
