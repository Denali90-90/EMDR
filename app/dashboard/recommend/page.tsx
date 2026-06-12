'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Recommendation {
  protocol: string;
  reasoning: string;
}

export default function RecommendationPage() {
  const [clientData, setClientData] = useState({
    age: 25,
    isPediatric: false,
    trauma: 'PTSD',
    previousProtocols: [],
    currentProgress: 'Initial assessment',
  });
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRecommend = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/protocol-recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clientData),
      });
      const data = await res.json();
      setRecommendation(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <Link
        href="/dashboard/sessions/new"
        className="text-cyan-400 hover:text-cyan-300 text-sm"
      >
        ← Back
      </Link>

      <h1 className="text-3xl font-bold text-white">AI Protocol Recommendation</h1>

      <div className="space-y-4 bg-slate-900/50 border border-slate-800 p-6 rounded-lg">
        <div>
          <label className="block text-sm font-semibold text-white mb-2">
            Client Age
          </label>
          <input
            type="number"
            value={clientData.age}
            onChange={(e) =>
              setClientData({
                ...clientData,
                age: parseInt(e.target.value),
                isPediatric: parseInt(e.target.value) < 18,
              })
            }
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-white mb-2">
            Trauma Type
          </label>
          <input
            type="text"
            value={clientData.trauma}
            onChange={(e) => setClientData({ ...clientData, trauma: e.target.value })}
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
            placeholder="e.g., PTSD, Anxiety, Panic"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-white mb-2">
            Current Progress
          </label>
          <input
            type="text"
            value={clientData.currentProgress}
            onChange={(e) =>
              setClientData({ ...clientData, currentProgress: e.target.value })
            }
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
            placeholder="e.g., Initial assessment, Good progress"
          />
        </div>

        <button
          onClick={handleRecommend}
          disabled={loading}
          className="w-full px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 rounded-lg font-semibold text-white"
        >
          {loading ? 'Analyzing...' : 'Get AI Recommendation'}
        </button>
      </div>

      {recommendation && (
        <div className="p-6 bg-emerald-900/20 border border-emerald-700/30 rounded-lg space-y-3">
          <h2 className="text-2xl font-bold text-emerald-400">{recommendation.protocol}</h2>
          <p className="text-emerald-200">{recommendation.reasoning}</p>
        </div>
      )}
    </div>
  );
}
