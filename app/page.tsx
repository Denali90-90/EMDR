'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-950 to-black">
      {/* Navigation */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-cyan-400 tracking-tight">EMDR BLS</h1>
            <p className="text-xs text-slate-400 mt-1">Clinical Bilateral Stimulation System</p>
          </div>
          <nav className="flex gap-6">
            <Link
              href="/dashboard"
              className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-semibold text-white transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/test-bls"
              className="px-6 py-2 border border-slate-600 hover:border-slate-500 rounded-lg font-semibold text-white transition-colors"
            >
              Test BLS
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 py-20">
        <div className="max-w-3xl text-center space-y-8">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">
                Professional EMDR BLS
              </span>
            </h2>
            <p className="text-xl text-slate-300 mb-4">
              A clinical-grade bilateral stimulation tool designed for licensed therapists who demand precision, control, and customization.
            </p>
            <p className="text-slate-400">
              Manage clients, create sessions, control real-time BLS, and track progress — all in one professional platform.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center pt-8">
            <Link
              href="/dashboard"
              className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 rounded-lg font-semibold text-white transition-all shadow-lg hover:shadow-cyan-500/30"
            >
              Go to Dashboard
            </Link>
            <Link
              href="/test-bls"
              className="px-8 py-3 border border-slate-600 hover:border-slate-500 rounded-lg font-semibold text-white transition-colors"
            >
              Test BLS Engine
            </Link>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16">
            <div className="p-6 bg-slate-900/30 border border-slate-800 rounded-lg hover:border-cyan-600/30 transition-colors">
              <div className="text-3xl mb-3">🧠</div>
              <h3 className="font-semibold text-white mb-2">Clinical Control</h3>
              <p className="text-sm text-slate-400">
                Real-time bilateral stimulation with customizable speed, visual modes, and audio settings.
              </p>
            </div>
            <div className="p-6 bg-slate-900/30 border border-slate-800 rounded-lg hover:border-cyan-600/30 transition-colors">
              <div className="text-3xl mb-3">👥</div>
              <h3 className="font-semibold text-white mb-2">Client Management</h3>
              <p className="text-sm text-slate-400">
                Organize clients, track session history, and access protocols tailored to their needs.
              </p>
            </div>
            <div className="p-6 bg-slate-900/30 border border-slate-800 rounded-lg hover:border-cyan-600/30 transition-colors">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="font-semibold text-white mb-2">Progress Tracking</h3>
              <p className="text-sm text-slate-400">
                Record SUD ratings, session notes, and visualize client progress over time.
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="pt-16 border-t border-slate-800 text-center">
            <p className="text-sm text-slate-500 mb-4">Built with modern, secure technology</p>
            <div className="flex flex-wrap gap-3 justify-center">
              {['Next.js 16', 'React 19', 'TypeScript', 'Tailwind', 'Vercel', 'Web Audio API'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs bg-slate-800 text-slate-300 rounded-full border border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 py-8">
        <div className="max-w-7xl mx-auto px-8 text-center text-sm text-slate-500">
          <p>© 2026 EMDR BLS. Clinical tool for licensed therapists only.</p>
          <p className="mt-2">
            <Link href="https://github.com/PabloPratt/emdr-bls" className="text-cyan-400 hover:text-cyan-300">
              Open source on GitHub
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
