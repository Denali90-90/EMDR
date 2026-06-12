'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface ClientInsight {
  triggerPatterns: string[];
  progressTrend: 'improving' | 'stable' | 'declining';
  recommendedFrequency: string;
  keyObservations: string[];
}

export default function ClientInsightsPage({
  params,
}: {
  params: { clientId: string };
}) {
  const [insights, setInsights] = useState<ClientInsight | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await fetch(`/api/ai/client-insights`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Client',
            age: 28,
            isPediatric: false,
            sessionHistory: [],
            clinicalNotes: '',
          }),
        });
        const data = await res.json();
        setInsights(data);
      } catch (error) {
        console.error('Failed to fetch insights:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, [params.clientId]);

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <Link
        href={`/dashboard/clients/${params.clientId}`}
        className="text-cyan-400 hover:text-cyan-300 text-sm"
      >
        ← Back to Client
      </Link>

      <h1 className="text-3xl font-bold text-white">AI Clinical Insights</h1>

      {loading ? (
        <div className="animate-pulse space-y-4">
          <div className="h-32 bg-slate-900/50 rounded"></div>
        </div>
      ) : insights ? (
        <div className="space-y-6">
          <div className="p-6 bg-green-900/20 border border-green-700/30 rounded-lg">
            <h2 className="font-semibold text-white mb-2">Progress Trend</h2>
            <p className="text-lg font-bold text-green-400 capitalize">{insights.progressTrend}</p>
          </div>

          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-lg">
            <h2 className="font-semibold text-white mb-2">Recommended Frequency</h2>
            <p className="text-cyan-400 text-lg">{insights.recommendedFrequency}</p>
          </div>

          {insights.triggerPatterns.length > 0 && (
            <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-lg">
              <h2 className="font-semibold text-white mb-3">Trigger Patterns</h2>
              <ul className="space-y-2">
                {insights.triggerPatterns.map((p, i) => (
                  <li key={i} className="text-slate-300 flex gap-2">
                    <span className="text-cyan-400">→</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="p-6 bg-red-900/20 border border-red-800 rounded-lg text-red-300">
          Failed to load insights
        </div>
      )}
    </div>
  );
}
