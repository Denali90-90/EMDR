'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/');

  const navItems = [
    { label: 'Overview', href: '/dashboard' },
    { label: 'Clients', href: '/dashboard/clients' },
    { label: 'Sessions', href: '/dashboard/sessions' },
    { label: 'Protocols', href: '/dashboard/protocols' },
    { label: 'Media Library', href: '/dashboard/library' },
  ];

  return (
    <div className="flex h-screen bg-slate-950">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-bold text-cyan-400">EMDR BLS</h1>
          <p className="text-xs text-slate-400 mt-1">Clinical System</p>
        </div>

        <nav className="flex-1 p-4 overflow-auto">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block px-4 py-2 rounded-lg transition-colors ${
                    isActive(item.href)
                      ? 'bg-cyan-600/20 text-cyan-400 border border-cyan-600/30'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-400">
          <p>Therapist: Your Mom</p>
          <Link href="/" className="text-cyan-400 hover:text-cyan-300 mt-2 block">
            ← Back to Home
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto bg-slate-950">{children}</div>
      </main>
    </div>
  );
}
