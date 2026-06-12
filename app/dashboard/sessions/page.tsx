'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

interface Session {
  id: string;
  session_code: string;
  status: string;
  mode: string;
  created_at: string;
  client?: { full_name: string };
  protocol?: { name: string };
}

export default function SessionsPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await fetch('/api/sessions');
        const data = await res.json();
        setSessions(data || []);
      } catch (error) {
        console.error('Failed to fetch sessions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-400 bg-green-900/20';
      case 'paused':
        return 'text-yellow-400 bg-yellow-900/20';
      case 'ended':
        return 'text-slate-400 bg-slate-800';
      default:
        return 'text-slate-400 bg-slate-800';
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Sessions</h1>
          <p className="text-slate-400">View and manage therapy sessions</p>
        </div>
        <Link
          href="/dashboard/sessions/new"
          className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg font-semibold text-white transition-colors"
        >
          + New Session
        </Link>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-slate-900/50 rounded-lg"></div>
          ))}
        </div>
      ) : sessions.length > 0 ? (
        <div className="space-y-4">
          {sessions.map((session) => (
            <Link
              key={session.id}
              href={`/dashboard/sessions/${session.id}`}
              className="block p-6 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-cyan-600/50 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-white">
                      {session.client?.full_name || 'Unnamed Client'}
                    </h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded capitalize ${getStatusColor(session.status)}`}>
                      {session.status}
                    </span>
                  </div>
                  <div className="flex gap-4 text-sm text-slate-400">
                    <span>Protocol: <span className="text-slate-300">{session.protocol?.name || 'N/A'}</span></span>
                    <span>Mode: <span className="text-slate-300">{session.mode || 'N/A'}</span></span>
                    <span>Code: <span className="text-cyan-400 font-mono">{session.session_code}</span></span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-400">
                    {formatDistanceToNow(new Date(session.created_at), { addSuffix: true })}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-slate-900/30 rounded-lg border border-slate-800">
          <p className="text-slate-400 mb-4">No sessions recorded yet</p>
          <Link href="/dashboard/sessions/new" className="text-cyan-400 hover:text-cyan-300">
            Start your first session →
          </Link>
        </div>
      )}
    </div>
  );
}
