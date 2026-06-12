'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import TherapistControlPanel from '@/components/session/TherapistControlPanel';
import { useRealtimeSession } from '@/hooks/useRealtimeSession';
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

export default function TherapistControlPage({ params }: { params: { sessionId: string } }) {
  const searchParams = useSearchParams();
  const code = searchParams.get('code') || '';
  const { sessionState, connected, updateConfig, updateStatus, endSession } = useRealtimeSession(code);
  const [sessionStartTime] = useState(Date.now());

  const config = sessionState?.config || DEFAULT_CONFIG;
  const status = sessionState?.status || 'pending';

  if (!connected) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Connecting...</h1>
          <p className="text-slate-400 mb-4">Setting up therapist control panel</p>
          <Link href="/dashboard/sessions" className="text-cyan-400 hover:text-cyan-300 text-sm">
            Back to dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Therapist Control Panel</h1>
            <div className="flex gap-4 text-sm text-slate-400">
              <span>Session Code: <span className="text-cyan-400 font-mono font-bold">{code}</span></span>
              <span>
                Status: <span className={`font-semibold ${
                  status === 'active' ? 'text-green-400' :
                  status === 'paused' ? 'text-yellow-400' :
                  'text-slate-400'
                }`}>{status.toUpperCase()}</span>
              </span>
            </div>
          </div>
          <Link
            href="/dashboard/sessions"
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-white text-sm font-semibold transition-colors"
          >
            Exit
          </Link>
        </div>

        {/* Control Panel */}
        <TherapistControlPanel
          config={config}
          status={status as any}
          onConfigChange={updateConfig}
          onStatusChange={(newStatus) => {
            if (newStatus === 'ended') {
              endSession();
            } else {
              updateStatus(newStatus);
            }
          }}
        />

        {/* Session Info */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Elapsed Time</p>
            <p className="text-2xl font-bold text-white">
              {Math.floor((Date.now() - sessionStartTime) / 1000)}s
            </p>
          </div>
          <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Current Speed</p>
            <p className="text-2xl font-bold text-cyan-400">{config.speed_hz.toFixed(1)} Hz</p>
          </div>
          <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Client Status</p>
            <p className={`text-2xl font-bold ${
              status === 'active' ? 'text-green-400' :
              status === 'paused' ? 'text-yellow-400' :
              'text-slate-400'
            }`}>
              {status === 'active' ? '🟢' : status === 'paused' ? '🟡' : '⚪'}
            </p>
          </div>
        </div>

        {/* Connection Status */}
        <div className="p-4 bg-slate-900/30 border border-slate-800 rounded-lg flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm text-slate-400">
            Connected via Supabase Realtime. Changes sync to client in real-time.
          </span>
        </div>
      </div>
    </div>
  );
}
