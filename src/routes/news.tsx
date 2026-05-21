import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/news')({
  component: NewsPage,
})

function NewsPage() {
  return (
    <div className="bg-black min-h-screen py-20 px-4">
      <div className="relative py-16 text-center mb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-red-700" />
            <span className="font-rajdhani text-sm uppercase tracking-[0.3em] text-red-500 font-semibold">Latest Updates</span>
            <div className="h-px w-8 bg-red-700" />
          </div>
          <h1 className="font-orbitron text-5xl sm:text-6xl font-black text-white mb-4">
            NEWS & <span className="text-red-500">UPDATES</span>
          </h1>
          <p className="text-gray-400 text-xl font-rajdhani max-w-2xl mx-auto">
            Stay informed about PDP's latest announcements, campaigns, and political developments.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Featured */}
        <div className="border border-red-900/40 bg-red-950/10 rounded-xl p-8 mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-red-700 text-white text-xs font-rajdhani font-bold uppercase tracking-wider px-3 py-1 rounded">Featured</span>
            <span className="text-gray-500 text-sm font-rajdhani">Party Launch 2024</span>
          </div>
          <h2 className="font-rajdhani text-3xl font-bold text-gray-100 mb-3">
            PDP Officially Launches — "A New Era for Indian Democracy"
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            The Parasite Democratic Party officially launched its national campaign today under the leadership of Sachin Chaurasiya. With a bold manifesto promising ₹4,50,000 crore in investment across Education, Healthcare, and Employment, PDP aims to challenge the political establishment and deliver real change for ordinary citizens.
          </p>
          <div className="flex items-center gap-3 text-gray-600 text-sm font-rajdhani">
            <span>📍 New Delhi</span>
            <span>•</span>
            <span>By PDP Communications Team</span>
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((item, i) => (
            <div key={i} className="card-hover border border-gray-800 bg-gray-900/20 rounded-xl overflow-hidden">
              <div className={`h-2 ${item.color}`} />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs font-rajdhani font-bold uppercase tracking-wider ${item.tagColor}`}>{item.tag}</span>
                </div>
                <h3 className="font-rajdhani text-lg font-bold text-gray-200 mb-2 leading-tight">{item.headline}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{item.summary}</p>
                <div className="text-gray-600 text-xs font-rajdhani">{item.date}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-16 border border-red-900/30 bg-red-950/10 rounded-xl p-8 text-center">
          <h2 className="font-rajdhani text-3xl font-bold text-gray-100 mb-3">Stay Updated</h2>
          <p className="text-gray-400 mb-6 font-rajdhani">Get the latest news and announcements from PDP directly in your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-black border border-red-900/50 text-gray-300 px-4 py-3 rounded font-rajdhani focus:outline-none focus:border-red-600"
            />
            <button className="bg-red-700 hover:bg-red-600 text-white font-rajdhani font-bold uppercase tracking-wider px-6 py-3 rounded transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const newsItems = [
  {
    tag: 'Education',
    tagColor: 'text-blue-400',
    color: 'bg-blue-700',
    headline: 'PDP Announces ₹2,00,000 Crore Education Mission Plan',
    summary: 'The comprehensive education reform package includes 5 lakh new teacher positions and digital classrooms for every school in India.',
    date: 'Party Announcement',
  },
  {
    tag: 'Healthcare',
    tagColor: 'text-green-400',
    color: 'bg-green-700',
    headline: 'Hospital Mission: Free Medicine for All BPL Families',
    summary: 'PDP\'s Government Hospital Mission will provide free essential medicines to all Below Poverty Line families under a new national scheme.',
    date: 'Policy Release',
  },
  {
    tag: 'Employment',
    tagColor: 'text-yellow-400',
    color: 'bg-yellow-700',
    headline: '2 Crore Jobs: PDP Releases Employment Mission Details',
    summary: 'Skill training centers, startup support, and rural employment programs form the backbone of the ₹1,50,000 crore Employment Mission.',
    date: 'Campaign Update',
  },
  {
    tag: 'Anti-Corruption',
    tagColor: 'text-red-400',
    color: 'bg-red-700',
    headline: 'Fast-Track Courts Bill: PDP\'s Zero Tolerance for Corruption',
    summary: 'PDP has proposed legislation for dedicated fast-track courts to resolve corruption cases within 6 months, with maximum penalties.',
    date: 'Policy Brief',
  },
  {
    tag: 'Governance',
    tagColor: 'text-purple-400',
    color: 'bg-purple-700',
    headline: 'Sachin Chaurasiya Unveils Digital Accountability Portal',
    summary: 'A first-of-its-kind platform will allow citizens to rate government services and track how their elected representatives are performing.',
    date: 'Tech Initiative',
  },
  {
    tag: 'Rally',
    tagColor: 'text-orange-400',
    color: 'bg-orange-700',
    headline: 'PDP Youth Wing Launches Across 10 States',
    summary: 'Young Indians are joining the PDP movement in record numbers as the party\'s youth wing expands its nationwide presence.',
    date: 'Movement Update',
  },
]
