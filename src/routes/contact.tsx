import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-black min-h-screen py-20 px-4">
      <div className="relative py-16 text-center mb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-red-700" />
            <span className="font-rajdhani text-sm uppercase tracking-[0.3em] text-red-500 font-semibold">Get in Touch</span>
            <div className="h-px w-8 bg-red-700" />
          </div>
          <h1 className="font-orbitron text-5xl sm:text-6xl font-black text-white mb-4">
            CONTACT <span className="text-red-500">US</span>
          </h1>
          <p className="text-gray-400 text-xl font-rajdhani max-w-2xl mx-auto">
            Reach out to PDP for inquiries, press, or to discuss how we can build a better India together.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="font-rajdhani text-2xl font-bold text-gray-100 mb-8">How to Reach PDP</h2>
            <div className="space-y-6 mb-10">
              {contactInfo.map(info => (
                <div key={info.label} className="flex gap-4 p-5 border border-red-900/20 rounded-lg">
                  <div className="text-2xl flex-shrink-0">{info.icon}</div>
                  <div>
                    <div className="font-rajdhani font-bold text-red-400 text-sm uppercase tracking-wider mb-1">{info.label}</div>
                    <div className="font-rajdhani text-gray-300">{info.value}</div>
                    {info.note && <div className="text-gray-600 text-xs mt-1">{info.note}</div>}
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-red-900/30 bg-red-950/10 rounded-xl p-6">
              <h3 className="font-rajdhani text-xl font-bold text-gray-200 mb-4">Office Hours</h3>
              <div className="space-y-2 text-sm font-rajdhani">
                <div className="flex justify-between text-gray-400">
                  <span>Monday – Friday</span>
                  <span className="text-gray-300">9:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Saturday</span>
                  <span className="text-gray-300">10:00 AM – 4:00 PM</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Sunday</span>
                  <span className="text-gray-500">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            {submitted ? (
              <div className="border border-red-700/50 bg-red-950/20 rounded-xl p-10 text-center flex flex-col items-center justify-center h-full">
                <div className="text-5xl mb-4">📨</div>
                <h2 className="font-orbitron text-2xl font-bold text-white mb-4">Message Sent!</h2>
                <p className="text-gray-400 font-rajdhani leading-relaxed">
                  Thank you for reaching out. Our team will respond to your message within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="border border-red-900/30 bg-red-950/5 rounded-xl p-8">
                <h2 className="font-rajdhani text-2xl font-bold text-gray-100 mb-6">Send a Message</h2>
                <div className="space-y-4">
                  <div>
                    <label className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider block mb-1.5">Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-black border border-red-900/40 focus:border-red-600 text-gray-300 px-4 py-3 rounded font-rajdhani focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider block mb-1.5">Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-black border border-red-900/40 focus:border-red-600 text-gray-300 px-4 py-3 rounded font-rajdhani focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider block mb-1.5">Subject *</label>
                    <select
                      required
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-black border border-red-900/40 focus:border-red-600 text-gray-300 px-4 py-3 rounded font-rajdhani focus:outline-none transition-colors"
                    >
                      <option value="">Select a subject</option>
                      <option>General Inquiry</option>
                      <option>Press & Media</option>
                      <option>Membership</option>
                      <option>Volunteering</option>
                      <option>Policy Questions</option>
                      <option>Partnership</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-rajdhani text-sm text-gray-400 uppercase tracking-wider block mb-1.5">Message *</label>
                    <textarea
                      required
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      rows={5}
                      className="w-full bg-black border border-red-900/40 focus:border-red-600 text-gray-300 px-4 py-3 rounded font-rajdhani focus:outline-none transition-colors resize-none"
                      placeholder="Your message..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-red-700 hover:bg-red-600 text-white font-rajdhani font-bold text-lg uppercase tracking-widest py-4 rounded transition-all glow-red"
                  >
                    Send Message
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

const contactInfo = [
  { icon: '📍', label: 'Headquarters', value: 'New Delhi, India', note: 'National Party Office' },
  { icon: '📧', label: 'Email', value: 'contact@pdpindia.org', note: 'For general inquiries' },
  { icon: '📞', label: 'Phone', value: '+91 11-XXXX-XXXX', note: 'Mon–Sat, 9AM–6PM IST' },
  { icon: '📰', label: 'Press & Media', value: 'press@pdpindia.org', note: 'For media inquiries and interviews' },
]
