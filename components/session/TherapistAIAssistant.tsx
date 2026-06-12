'use client';

import { useState, useEffect } from 'react';

interface GuidanceItem {
  type: 'guidance' | 'warning' | 'insight';
  message: string;
  timestamp: Date;
}

export default function TherapistAIAssistant({
  protocol,
  currentSUD,
  clientAge,
  phase,
  elapsedTime,
}: {
  protocol: string;
  currentSUD: number;
  clientAge: number;
  phase: 'assessment' | 'desensitization' | 'installation' | 'closure';
  elapsedTime: number;
}) {
  const [guidance, setGuidance] = useState<GuidanceItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const generateGuidance = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/ai/guidance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            protocolName: protocol,
            currentSUD,
            clientAge,
            recentProgress: `${elapsedTime}s elapsed`,
            currentPhase: phase,
          }),
        });

        const data = await res.json();
        setGuidance([
          {
            type: 'guidance',
            message: data.guidance,
            timestamp: new Date(),
          },
        ]);
      } catch (error) {
        console.error('Failed to get guidance:', error);
      } finally {
        setLoading(false);
      }
    };

    const interval = setInterval(generateGuidance, 30000);
    generateGuidance();
    return () => clearInterval(interval);
  }, [protocol, currentSUD, clientAge, phase, elapsedTime]);

  return (
    <div className="fixed bottom-4 right-4 w-96 max-h-96 bg-slate-900/95 border border-cyan-600/50 rounded-lg shadow-2xl overflow-hidden">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full px-4 py-3 bg-cyan-600/20 border-b border-cyan-600/50 flex justify-between items-center hover:bg-cyan-600/30 transition-colors"
      >
        <span className="font-semibold text-cyan-400 flex items-center gap-2">
          <span>🤖</span> AI Therapist Guide
        </span>
        <span className="text-sm">{collapsed ? '▼' : '▲'}</span>
      </button>

      {!collapsed && (
        <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
          {loading && (
            <div className="animate-pulse text-slate-400 text-sm">
              Analyzing session...
            </div>
          )}

          {guidance.length > 0 && (
            <div className="p-3 bg-cyan-900/20 border border-cyan-700/30 rounded-lg">
              <p className="text-sm text-cyan-200 leading-relaxed">
                {guidance[0].message}
              </p>
              <p className="text-xs text-slate-500 mt-2">
                {guidance[0].timestamp.toLocaleTimeString()}
              </p>
            </div>
          )}

          {/* Contextual tips based on phase */}
          <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg text-xs text-slate-300 space-y-1">
            <p className="font-semibold text-slate-200">Phase: {phase}</p>
            {phase === 'assessment' && (
              <>
                <p>• Establish baseline SUD and identify trauma</p>
                <p>• Build therapeutic alliance</p>
              </>
            )}
            {phase === 'desensitization' && (
              <>
                <p>• Monitor SUD reduction (aim 0-2)</p>
                <p>• Adjust speed if stuck</p>
                <p>• Current SUD: {currentSUD}</p>
              </>
            )}
            {phase === 'installation' && (
              <>
                <p>• Reinforce positive cognition</p>
                <p>• Pair with BLS for integration</p>
              </>
            )}
            {phase === 'closure' && (
              <>
                <p>• Return to baseline safety</p>
                <p>• Schedule follow-up</p>
              </>
            )}
          </div>

          {/* SUD-based recommendations */}
          {currentSUD > 7 && (
            <div className="p-3 bg-red-900/20 border border-red-700/30 rounded-lg">
              <p className="text-xs text-red-300 font-semibold">
                ⚠️ High SUD ({currentSUD}/10)
              </p>
              <p className="text-xs text-red-200 mt-1">
                Consider slowing BLS or taking a break
              </p>
            </div>
          )}

          {currentSUD < 3 && phase === 'desensitization' && (
            <div className="p-3 bg-green-900/20 border border-green-700/30 rounded-lg">
              <p className="text-xs text-green-300 font-semibold">
                ✓ Excellent progress
              </p>
              <p className="text-xs text-green-200 mt-1">
                Client ready to move forward
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
