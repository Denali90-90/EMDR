'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function DashboardPage() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sessRes, clientRes] = await Promise.all([
          fetch('/api/sessions'),
          fetch('/api/clients'),
        ]);
        setSessions(await sessRes.json());
        setClients(await clientRes.json());
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const activeSessions = sessions.filter((s) => s.status === 'active').length;
  const completedSessions = sessions.filter((s) => s.status === 'ended').length;

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Therapist Dashboard</h1>
        <p className="text-slate-400">AI-powered EMDR session management</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-lg">
          <p className="text-sm text-slate-400 mb-1">Total Clients</p>
          <p className="text-3xl font-bold text-white">{clients.length}</p>
        </div>
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-lg">
          <p className="text-sm text-slate-400 mb-1">Sessions</p>
          <p className="text-3xl font-bold text-white">{sessions.length}</p>
        </div>
        <div className="p-6 bg-green-900/20 border border-green-700/30 rounded-lg">
          <p className="text-sm text-green-400 mb-1">Active Now</p>
          <p className="text-3xl font-bold text-green-400">{activeSessions}</p>
        </div>
        <div className="p-6 bg-blue-900/20 border border-blue-700/30 rounded-lg">
          <p className="text-sm text-blue-400 mb-1">Completed</p>
          <p className="text-3xl font-bold text-blue-400">{completedSessions}</p>
        </div>
      </div>

      {/* AI Features */}
      <div className="grid grid-cols-3 gap-4">
        <Link
          href="/dashboard/recommend"
          className="p-6 bg-gradient-to-br from-cyan-900/20 to-slate-900/50 border border-cyan-700/30 rounded-lg hover:border-cyan-600/50 transition-colors"
        >
          <div className="text-3xl mb-2">🤖</div>
          <h3 className="font-semibold text-white mb-1">AI Protocol Recommendation</h3>
          <p className="text-sm text-slate-400">Get intelligent protocol suggestions</p>
        </Link>

        <Link
          href="/dashboard/sessions"
          className="p-6 bg-gradient-to-br from-emerald-900/20 to-slate-900/50 border border-emerald-700/30 rounded-lg hover:border-emerald-600/50 transition-colors"
        >
          <div className="text-3xl mb-2">📊</div>
          <h3 className="font-semibold text-white mb-1">Session Analytics</h3>
          <p className="text-sm text-slate-400">View detailed session insights</p>
        </Link>

        <Link
          href="/dashboard/clients"
          className="p-6 bg-gradient-to-br from-purple-900/20 to-slate-900/50 border border-purple-700/30 rounded-lg hover:border-purple-600/50 transition-colors"
        >
          <div className="text-3xl mb-2">👥</div>
          <h3 className="font-semibold text-white mb-1">Client Management</h3>
          <p className="text-sm text-slate-400">Track client progress and history</p>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4">
        <Link
          href="/dashboard/sessions/new"
          className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 rounded-lg font-semibold text-white transition-colors"
        >
          + Start New Session
        </Link>
        <Link
          href="/dashboard/clients/new"
          className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-semibold text-white transition-colors"
        >
          + Add Client
        </Link>
      </div>

      {/* AI Banner */}
      <div className="p-6 bg-gradient-to-r from-cyan-900/20 to-purple-900/20 border border-cyan-700/30 rounded-lg">
        <div className="flex gap-4 items-start">
          <span className="text-3xl">✨</span>
          <div>
            <h3 className="font-semibold text-white mb-1">AI-Powered Insights</h3>
            <p className="text-sm text-slate-300">
              This dashboard uses Claude AI to analyze sessions, recommend protocols, generate clinical notes, and provide real-time therapist guidance. All insights are evidence-based and designed to enhance your EMDR practice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
