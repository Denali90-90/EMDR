'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BLSEngine } from '@/components/bls/BLSEngine';
import TherapistControlPanel from '@/components/session/TherapistControlPanel';
import type { BLSConfig } from '@/lib/types';

const DEFAULT_CONFIG: BLSConfig = {
  visual_mode: 'moving_dot',
  speed_hz: 1.5,
  audio_enabled: true,
  audio_tone_hz_left: 440,
  audio_tone_hz_right: 440,
  audio_volume: 0.3,
  dot_color: '#06b6d4',
  dot_size: 'medium',
  flash_color: '#06b6d4',
  image_category: 'happy_kids',
  custom_image_ids: [],
};

export default function SingleDeviceSessionPage({ params }: { params: { sessionId: string } }) {
  const [config, setConfig] = useState<BLSConfig>(DEFAULT_CONFIG);
  const [status, setStatus] = useState<'pending' | 'active' | 'paused' | 'ended'>('pending');
  const [sessionStartTime] = useState(Date.now());

  const handleConfigChange = (updates: Partial<BLSConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  const handleStatusChange = (newStatus: 'active' | 'paused' | 'ended') => {
    setStatus(newStatus);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-slate-800 bg-slate-900/30">
        <div>
          <h1 className="text-lg font-bold text-white">EMDR Session</h1>
          <p className="text-xs text-slate-400">Single Device Split-Screen</p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="text-sm text-slate-400">
            {status === 'active' ? (
              <span className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Running
              </span>
            ) : status === 'paused' ? (
              <span className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
                Paused
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-slate-500 rounded-full"></span>
                Pending
              </span>
            )}
          </div>
          <Link
            href="/dashboard/sessions"
            className="px-3 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-white transition-colors"
          >
            Exit
          </Link>
        </div>
      </div>

      {/* Main Content - Split Screen */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 p-4 overflow-hidden">
        {/* BLS Display - 2/3 width on desktop, full on mobile */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
          {status === 'active' ? (
            <BLSEngine config={config} isRunning={true} fullscreen={false} />
          ) : (
            <div className="w-full h-full flex items-center justify-center flex-col gap-4">
              {status === 'paused' ? (
                <>
                  <div className="text-6xl">⏸</div>
                  <p className="text-white text-lg font-semibold">Session Paused</p>
                  <p className="text-slate-400">Click Start below to resume</p>
                </>
              ) : (
                <>
                  <div className="text-6xl">▶</div>
                  <p className="text-white text-lg font-semibold">Ready to Begin</p>
                  <p className="text-slate-400">Configure settings and click Start</p>
                </>
              )}
            </div>
          )}
        </div>

        {/* Controls - 1/3 width on desktop, full on mobile */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-lg p-4 overflow-y-auto">
          <TherapistControlPanel
            config={config}
            status={status}
            onConfigChange={handleConfigChange}
            onStatusChange={handleStatusChange}
          />
        </div>
      </div>

      {/* Session Info Bar */}
      <div className="grid grid-cols-3 gap-4 p-4 bg-slate-900/30 border-t border-slate-800">
        <div className="text-center">
          <p className="text-xs text-slate-500 uppercase tracking-wide">Elapsed</p>
          <p className="text-lg font-bold text-white">
            {Math.floor((Date.now() - sessionStartTime) / 1000)}s
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500 uppercase tracking-wide">Speed</p>
          <p className="text-lg font-bold text-cyan-400">{config.speed_hz.toFixed(1)} Hz</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500 uppercase tracking-wide">Mode</p>
          <p className="text-lg font-bold text-slate-300">{config.visual_mode}</p>
        </div>
      </div>
    </div>
  );
}
