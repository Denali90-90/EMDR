'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

interface Client {
  id: string;
  full_name: string;
  date_of_birth: string;
  general_notes: string;
  sessions?: Array<{ id: string; status: string; created_at: string }>;
}

export default function ClientDetailPage({ params }: { params: { clientId: string } }) {
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const res = await fetch(`/api/clients/${params.clientId}`);
        const data = await res.json();
        setClient(data);
      } catch (error) {
        console.error('Failed to fetch client:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchClient();
  }, [params.clientId]);

  const calculateAge = (dob: string) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  if (loading) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-slate-900/50 rounded w-1/2"></div>
          <div className="h-40 bg-slate-900/50 rounded"></div>
        </div>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 text-red-300">
          Client not found
        </div>
      </div>
    );
  }

  const age = calculateAge(client.date_of_birth);
  const isPediatric = age < 18;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Link href="/dashboard/clients" className="text-cyan-400 hover:text-cyan-300 text-sm mb-4 block">
        ← Back to Clients
      </Link>

      <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">{client.full_name}</h1>
          <p className="text-slate-400">Client ID: {client.id}</p>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-12">
          <div>
            <p className="text-sm text-slate-400 mb-1">Type</p>
            <p className={`text-xl font-semibold ${isPediatric ? 'text-emerald-400' : 'text-blue-400'}`}>
              {isPediatric ? '👶 Pediatric' : '👤 Adult'}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-400 mb-1">Age</p>
            <p className="text-xl font-semibold text-white">{age} years old</p>
          </div>
          <div>
            <p className="text-sm text-slate-400 mb-1">Date of Birth</p>
            <p className="text-xl font-semibold text-white">{client.date_of_birth}</p>
          </div>
          <div>
            <p className="text-sm text-slate-400 mb-1">Total Sessions</p>
            <p className="text-xl font-semibold text-white">{client.sessions?.length || 0}</p>
          </div>
        </div>

        {client.general_notes && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-2">Notes</h3>
            <p className="text-slate-300 whitespace-pre-wrap">{client.general_notes}</p>
          </div>
        )}

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">Session History</h3>
          <div className="space-y-2 text-sm text-slate-400">
            {client.sessions && client.sessions.length > 0 ? (
              client.sessions.map((session) => (
                <Link
                  key={session.id}
                  href={`/dashboard/sessions/${session.id}`}
                  className="p-3 bg-slate-800 hover:bg-slate-700 rounded flex justify-between items-center transition-colors"
                >
                  <span>Session {session.id.slice(0, 8)}</span>
                  <span className="text-xs text-slate-500">
                    {formatDistanceToNow(new Date(session.created_at), { addSuffix: true })}
                  </span>
                </Link>
              ))
            ) : (
              <p className="text-slate-400">No sessions recorded yet</p>
            )}
          </div>
        </div>

        <div className="flex gap-4">
          <Link
            href={`/session/new?client=${params.clientId}`}
            className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg font-semibold text-white transition-colors"
          >
            Start Session with This Client
          </Link>
          <Link
            href={`/dashboard/clients/${params.clientId}/edit`}
            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg font-semibold text-white transition-colors"
          >
            Edit Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
