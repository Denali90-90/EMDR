'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

interface Client {
  id: string;
  full_name: string;
  date_of_birth: string;
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await fetch('/api/clients');
        const data = await res.json();
        setClients(data || []);
      } catch (error) {
        console.error('Failed to fetch clients:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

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

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Clients</h1>
          <p className="text-slate-400">Manage your therapy clients</p>
        </div>
        <Link
          href="/dashboard/clients/new"
          className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-semibold text-white transition-colors"
        >
          + Add Client
        </Link>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-slate-900/50 rounded-lg"></div>
          ))}
        </div>
      ) : clients.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-400 mb-4">No clients yet</p>
          <Link href="/dashboard/clients/new" className="text-cyan-400 hover:text-cyan-300">
            Create the first one →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {clients.map((client) => {
            const age = calculateAge(client.date_of_birth);
            const isPediatric = age < 18;

            return (
              <Link
                key={client.id}
                href={`/dashboard/clients/${client.id}`}
                className="block p-4 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors group"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {client.full_name}
                    </h3>
                    <div className="flex gap-3 mt-2 text-sm text-slate-400">
                      <span>Age: {age}</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        isPediatric
                          ? 'bg-emerald-900/30 text-emerald-200'
                          : 'bg-blue-900/30 text-blue-200'
                      }`}>
                        {isPediatric ? '👶 Pediatric' : '👤 Adult'}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
