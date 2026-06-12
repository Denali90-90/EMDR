'use client';

import { useState, useEffect } from 'react';

interface Protocol {
  id: string;
  name: string;
  description?: string;
  config?: any;
  is_system?: boolean;
}

export default function ProtocolsPage() {
  const [protocols, setProtocols] = useState<Protocol[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProtocols = async () => {
      try {
        const res = await fetch('/api/protocols');
        const data = await res.json();
        setProtocols(data || []);
      } catch (error) {
        console.error('Failed to fetch protocols:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProtocols();
  }, []);

  if (loading) {
    return (
      <div className="p-8 max-w-7xl mx-auto">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-slate-900/50 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Protocol Templates</h1>
          <p className="text-slate-400">Manage BLS configurations and templates</p>
        </div>
      </div>

      <div className="space-y-4">
        {protocols.length > 0 ? (
          protocols.map((protocol) => (
            <div
              key={protocol.id}
              className="p-6 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-white text-lg">{protocol.name}</h3>
                  <p className="text-sm text-slate-400 mt-1">{protocol.description || 'No description'}</p>
                  <div className="flex gap-4 mt-3 text-sm">
                    <span className="text-slate-400">
                      Speed: <span className="text-cyan-400 font-semibold">{protocol.config?.speed_hz || 'N/A'} Hz</span>
                    </span>
                    <span className="text-slate-400">
                      Mode: <span className="text-cyan-400 font-semibold">{protocol.config?.visual_mode || 'N/A'}</span>
                    </span>
                  </div>
                </div>
                {protocol.is_system && (
                  <span className="px-3 py-1 bg-slate-700/50 text-slate-300 text-xs font-medium rounded">
                    System
                  </span>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="p-6 bg-slate-900/30 border border-slate-800 rounded-lg text-center">
            <p className="text-slate-400">No protocols found. Supabase may not be configured.</p>
          </div>
        )}
      </div>

      <div className="mt-8 p-6 bg-slate-900/30 border border-slate-800 rounded-lg">
        <p className="text-slate-400 text-sm">
          💡 Custom protocols coming soon. You'll be able to save your own BLS configurations per client.
        </p>
      </div>
    </div>
  );
}
