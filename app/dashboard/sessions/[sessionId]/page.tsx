'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AIInsights from '@/components/session/AIInsights';

interface Session {
  id: string;
  session_code: string;
  status: string;
  mode: string;
  client?: { full_name: string };
  protocol?: { name: string };
}

export default function SessionDetailPage({
  params,
}: {
  params: { sessionId: string };
}) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await fetch(`/api/sessions/${params.sessionId}`);
        const data = await res.json();
        setSession(data);
      } catch (error) {
        console.error('Failed to fetch session:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [params.sessionId]);

  if (loading) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="animate-pulse space-y-4">
          <div className="h-12 bg-slate-900/50 rounded w-1/2"></div>
          <div className="h-64 bg-slate-900/50 rounded"></div>
        </div>
      </div>
    );
  }

  const sessionData = {
    duration: 30,
    protocolName: session?.protocol?.name || 'Unknown',
    sudRatings: [8, 6, 4, 2],
    clientNotes: 'Session completed successfully',
    therapistObservations: 'Good engagement with protocol',
    clientAge: 28,
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <Link
        href="/dashboard/sessions"
        className="text-cyan-400 hover:text-cyan-300 text-sm"
      >
        ← Back to Sessions
      </Link>

      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Session Summary</h1>
        <p className="text-slate-400">{session?.client?.full_name}</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
          <p className="text-xs text-slate-500 uppercase">Protocol</p>
          <p className="text-lg font-bold text-white">{session?.protocol?.name}</p>
        </div>
        <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
          <p className="text-xs text-slate-500 uppercase">Code</p>
          <p className="text-lg font-bold text-cyan-400">{session?.session_code}</p>
        </div>
        <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
          <p className="text-xs text-slate-500 uppercase">Status</p>
          <p className="text-lg font-bold text-green-400">{session?.status}</p>
        </div>
      </div>

      {session && <AIInsights sessionData={sessionData} />}
    </div>
  );
}
