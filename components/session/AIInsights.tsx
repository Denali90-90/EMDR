'use client';

import { useState, useEffect } from 'react';

interface Insight {
  sessionQuality: number;
  clientProgress: string;
  recommendedAdjustments: string[];
  nextProtocol: string;
  therapeuticNotes: string;
}

export default function AIInsights({
  sessionData,
}: {
  sessionData: any;
}) {
  const [insights, setInsights] = useState<Insight | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const analyzeSession = async () => {
      try {
        const res = await fetch('/api/ai/analyze-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sessionData),
        });
        const data = await res.json();
        setInsights(data);
      } catch (error) {
        console.error('Failed to analyze session:', error);
      } finally {
        setLoading(false);
      }
    };

    analyzeSession();
  }, [sessionData]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-32 bg-slate-800 rounded-lg"></div>
      </div>
    );
  }

  if (!insights) {
    return (
      <div className="p-4 bg-red-900/20 border border-red-800 rounded-lg text-red-300">
        Failed to generate insights
      </div>
    );
  }

  const qualityColor =
    insights.sessionQuality > 75
      ? 'text-green-400'
      : insights.sessionQuality > 50
        ? 'text-yellow-400'
        : 'text-red-400';

  return (
    <div className="space-y-6 bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-cyan-900/30 p-6 rounded-lg">
      {/* Quality Score */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-white">AI Session Quality</h3>
          <span className={`text-2xl font-bold ${qualityColor}`}>
            {insights.sessionQuality}%
          </span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${
              insights.sessionQuality > 75
                ? 'bg-green-500'
                : insights.sessionQuality > 50
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
            }`}
            style={{ width: `${insights.sessionQuality}%` }}
          />
        </div>
      </div>

      {/* Progress */}
      <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
        <p className="text-sm text-slate-400 mb-1">Client Progress</p>
        <p className="text-white">{insights.clientProgress}</p>
      </div>

      {/* Adjustments */}
      {insights.recommendedAdjustments.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-cyan-400 mb-2">
            Recommended Adjustments
          </p>
          <ul className="space-y-1">
            {insights.recommendedAdjustments.map((adj, i) => (
              <li key={i} className="text-sm text-slate-300 flex gap-2">
                <span className="text-cyan-500">•</span>
                {adj}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Next Protocol */}
      <div className="p-4 bg-emerald-900/20 border border-emerald-700/30 rounded-lg">
        <p className="text-sm text-emerald-400 font-semibold mb-1">
          AI Recommended Next Protocol
        </p>
        <p className="text-emerald-200">{insights.nextProtocol}</p>
      </div>

      {/* Therapeutic Notes */}
      {insights.therapeuticNotes && (
        <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
          <p className="text-sm text-slate-400 mb-2">Therapeutic Notes</p>
          <p className="text-slate-300 text-sm">{insights.therapeuticNotes}</p>
        </div>
      )}

      <div className="pt-4 border-t border-slate-700 flex items-center gap-2 text-xs text-slate-500">
        <span>🤖</span>
        <span>AI-generated insights from session data</span>
      </div>
    </div>
  );
}
