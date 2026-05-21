import { HeadContent, Scripts, createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { useState } from 'react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Parasite Democratic Party (PDP) — People • Justice • Education' },
      { name: 'description', content: 'Parasite Democratic Party — Fighting for equality, justice, and education for all citizens.' },
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
})

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Party' },
  { to: '/manifesto', label: 'Manifesto' },
  { to: '/education', label: 'Education' },
  { to: '/hospital', label: 'Hospital' },
  { to: '/employment', label: 'Employment' },
  { to: '/governance', label: 'Governance' },
  { to: '/news', label: 'News' },
  { to: '/join', label: 'Join Us' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 border-b border-red-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <AntLogo size={36} />
            <div>
              <div className="font-orbitron text-sm font-bold text-red-500 leading-none">PDP</div>
              <div className="text-xs text-gray-400 font-rajdhani leading-none">Parasite Democratic Party</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className="px-3 py-1.5 text-xs font-rajdhani font-semibold uppercase tracking-wider text-gray-300 hover:text-red-400 transition-colors rounded"
                activeProps={{ className: 'text-red-500 bg-red-950/40' }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Join CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/join"
              className="hidden sm:flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white text-xs font-rajdhani font-bold uppercase tracking-wider px-4 py-2 rounded transition-all glow-red"
            >
              Join PDP
            </Link>
            <button
              className="lg:hidden text-gray-300 hover:text-white p-2"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <div className="w-5 h-0.5 bg-current mb-1 transition-all" style={{ transform: open ? 'rotate(45deg) translate(3px, 6px)' : '' }} />
              <div className="w-5 h-0.5 bg-current mb-1 transition-all" style={{ opacity: open ? 0 : 1 }} />
              <div className="w-5 h-0.5 bg-current transition-all" style={{ transform: open ? 'rotate(-45deg) translate(3px, -6px)' : '' }} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden pb-4 border-t border-red-900/30 pt-3">
            <div className="grid grid-cols-2 gap-1">
              {navLinks.map(l => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 text-sm font-rajdhani font-semibold uppercase tracking-wider text-gray-300 hover:text-red-400 hover:bg-red-950/30 rounded transition-colors"
                  activeProps={{ className: 'text-red-500 bg-red-950/40' }}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="bg-black border-t border-red-900/30 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <AntLogo size={40} />
              <div>
                <div className="font-orbitron text-lg font-bold text-red-500">PDP</div>
                <div className="text-sm text-gray-400 font-rajdhani">Parasite Democratic Party</div>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              A new political force for the people — committed to justice, equal opportunity, and transformative education for every citizen.
            </p>
            <div className="mt-4 font-rajdhani text-red-400 font-semibold tracking-widest text-sm uppercase">
              People • Justice • Education
            </div>
          </div>
          <div>
            <div className="font-rajdhani font-bold text-gray-300 uppercase tracking-wider mb-3 text-sm">Quick Links</div>
            <ul className="space-y-2">
              {navLinks.slice(0, 5).map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-gray-500 hover:text-red-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-rajdhani font-bold text-gray-300 uppercase tracking-wider mb-3 text-sm">Missions</div>
            <ul className="space-y-2">
              {navLinks.slice(5).map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-gray-500 hover:text-red-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-red-900/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-gray-600 text-xs font-rajdhani">
            © 2024 Parasite Democratic Party. All rights reserved.
          </div>
          <div className="text-gray-600 text-xs font-rajdhani uppercase tracking-wider">
            Leader: Sachin Chaurasiya
          </div>
        </div>
      </div>
    </footer>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-black text-gray-100">
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function RootLayout() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

// Reusable SVG Ant Logo component
export function AntLogo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="ant-mascot" fill="none">
      {/* Body */}
      <ellipse cx="50" cy="62" rx="14" ry="18" fill="#cc0000" />
      {/* Thorax */}
      <ellipse cx="50" cy="45" rx="10" ry="10" fill="#cc0000" />
      {/* Head */}
      <ellipse cx="50" cy="28" rx="9" ry="8" fill="#cc0000" />
      {/* Eyes */}
      <circle cx="45" cy="25" r="2.5" fill="#ff4444" />
      <circle cx="55" cy="25" r="2.5" fill="#ff4444" />
      <circle cx="45.5" cy="24.5" r="1" fill="white" />
      <circle cx="55.5" cy="24.5" r="1" fill="white" />
      {/* Antennae */}
      <line x1="44" y1="21" x2="30" y2="10" stroke="#c0c0c0" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="29" cy="9" r="2" fill="#c0c0c0" />
      <line x1="56" y1="21" x2="70" y2="10" stroke="#c0c0c0" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="71" cy="9" r="2" fill="#c0c0c0" />
      {/* Mandibles */}
      <path d="M43 33 Q36 38 34 43" stroke="#c0c0c0" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M57 33 Q64 38 66 43" stroke="#c0c0c0" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* Legs - left */}
      <line x1="40" y1="48" x2="22" y2="42" stroke="#c0c0c0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="40" y1="55" x2="20" y2="55" stroke="#c0c0c0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="40" y1="63" x2="22" y2="70" stroke="#c0c0c0" strokeWidth="1.5" strokeLinecap="round" />
      {/* Legs - right */}
      <line x1="60" y1="48" x2="78" y2="42" stroke="#c0c0c0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="60" y1="55" x2="80" y2="55" stroke="#c0c0c0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="60" y1="63" x2="78" y2="70" stroke="#c0c0c0" strokeWidth="1.5" strokeLinecap="round" />
      {/* Abdomen segment line */}
      <ellipse cx="50" cy="72" rx="10" ry="6" fill="#aa0000" />
      {/* Silver highlight */}
      <ellipse cx="47" cy="60" rx="4" ry="5" fill="rgba(192,192,192,0.15)" />
    </svg>
  )
}
