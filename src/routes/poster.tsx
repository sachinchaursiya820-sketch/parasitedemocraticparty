import { createFileRoute } from '@tanstack/react-router'
import { AntLogo } from './__root'

export const Route = createFileRoute('/poster')({
  component: PosterPage,
})

function PosterPage() {
  return (
    <div className="bg-black min-h-screen py-20 px-4 flex flex-col items-center justify-center">
      <div className="mb-8 text-center text-gray-500 font-rajdhani text-sm uppercase tracking-widest">
        Official PDP Party Poster
      </div>

      {/* Poster */}
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-xl shadow-2xl"
        style={{ background: 'linear-gradient(135deg, #050505 0%, #0a0000 40%, #1a0000 70%, #0a0000 100%)' }}
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(204,0,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(204,0,0,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Red corner accents */}
        <div className="absolute top-0 left-0 w-20 h-20 border-l-4 border-t-4 border-red-700" />
        <div className="absolute top-0 right-0 w-20 h-20 border-r-4 border-t-4 border-red-700" />
        <div className="absolute bottom-0 left-0 w-20 h-20 border-l-4 border-b-4 border-red-700" />
        <div className="absolute bottom-0 right-0 w-20 h-20 border-r-4 border-b-4 border-red-700" />

        {/* Glow orbs */}
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-red-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-60 h-60 bg-red-800/15 rounded-full blur-3xl" />

        {/* Content */}
        <div className="relative z-10 px-10 py-12 text-center">
          {/* PDP Badge */}
          <div
            className="inline-flex items-center gap-2 border px-5 py-2 rounded-full mb-8"
            style={{ borderColor: 'rgba(204,0,0,0.5)', background: 'rgba(80,0,0,0.3)' }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
            <span className="font-orbitron text-xs uppercase tracking-[0.3em] text-red-400">Parasite Democratic Party</span>
            <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
          </div>

          {/* Ant Mascot */}
          <div className="flex justify-center mb-8">
            <div
              className="relative p-6 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(204,0,0,0.15) 0%, transparent 70%)' }}
            >
              <AntLogo size={130} />
            </div>
          </div>

          {/* Main Slogan */}
          <h1
            className="font-orbitron font-black leading-none mb-2"
            style={{ fontSize: 'clamp(2.5rem, 10vw, 5rem)', color: 'white', textShadow: '0 0 30px rgba(255,255,255,0.2)' }}
          >
            POWER TO
          </h1>
          <h1
            className="font-orbitron font-black leading-none mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 10vw, 5rem)',
              color: '#cc0000',
              textShadow: '0 0 30px rgba(204,0,0,0.8), 0 0 60px rgba(204,0,0,0.4)',
            }}
          >
            THE PEOPLE
          </h1>

          {/* Tagline */}
          <div
            className="font-rajdhani text-lg font-bold uppercase tracking-[0.4em] mb-8"
            style={{ color: '#c0c0c0' }}
          >
            People &nbsp;•&nbsp; Justice &nbsp;•&nbsp; Education
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #cc0000)' }} />
            <div className="w-2 h-2 bg-red-700 rotate-45 flex-shrink-0" />
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, #cc0000)' }} />
          </div>

          {/* Investment figures */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Education', amount: '₹2L Cr', icon: '🎓' },
              { label: 'Healthcare', amount: '₹1L Cr', icon: '🏥' },
              { label: 'Employment', amount: '₹1.5L Cr', icon: '💼' },
            ].map(item => (
              <div
                key={item.label}
                className="rounded-lg py-3 px-2"
                style={{ background: 'rgba(204,0,0,0.1)', border: '1px solid rgba(204,0,0,0.2)' }}
              >
                <div className="text-lg mb-1">{item.icon}</div>
                <div className="font-orbitron text-xs font-bold" style={{ color: '#ff3333' }}>{item.amount}</div>
                <div className="font-rajdhani text-xs" style={{ color: '#808080' }}>{item.label}</div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div
            className="rounded-lg py-4 px-6 mb-8"
            style={{ background: 'rgba(204,0,0,0.15)', border: '1px solid rgba(204,0,0,0.4)' }}
          >
            <div className="font-rajdhani text-xs uppercase tracking-widest mb-1" style={{ color: '#808080' }}>Total Proposed Investment</div>
            <div
              className="font-orbitron text-2xl font-black"
              style={{ color: '#ff3333', textShadow: '0 0 20px rgba(255,51,51,0.6)' }}
            >
              ₹4,50,000 CRORE
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(192,192,192,0.3))' }} />
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, rgba(192,192,192,0.3))' }} />
          </div>

          {/* Leader */}
          <div className="mb-6">
            <div className="font-rajdhani text-xs uppercase tracking-[0.3em] mb-1" style={{ color: '#666' }}>Led By</div>
            <div className="font-orbitron text-xl font-bold" style={{ color: '#e8e8e8' }}>Sachin Chaurasiya</div>
            <div className="font-rajdhani text-sm uppercase tracking-widest" style={{ color: '#cc0000' }}>Party Leader</div>
          </div>

          {/* PDP Logo mark */}
          <div className="font-orbitron text-4xl font-black" style={{ color: '#cc0000', opacity: 0.4 }}>PDP</div>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-600 text-xs font-rajdhani uppercase tracking-widest">
        Parasite Democratic Party — For the People of India
      </div>
    </div>
  )
}
