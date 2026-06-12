'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { BLSEngine } from '@/components/bls/BLSEngine';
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

export default function SessionDisplayPage({ params }: { params: { sessionId: string } }) {
  const searchParams = useSearchParams();
  const code = searchParams.get('code') || '';
  const [audioInitialized, setAudioInitialized] = useState(false);
  const { sessionState, connected } = useRealtimeSession(code);

  const config = sessionState?.config || DEFAULT_CONFIG;
  const status = sessionState?.status || 'pending';

  const handleStart = () => {
    setAudioInitialized(true);
  };

  if (!connected) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center flex-col gap-4">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <h1 className="text-2xl font-bold text-white mb-2">Connecting to session...</h1>
          <p className="text-slate-400">Waiting for therapist to start</p>
        </div>
      </div>
    );
  }

  if (status === 'ended') {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center flex-col gap-4">
        <div className="text-center">
          <div className="text-6xl mb-4">✓</div>
          <h1 className="text-2xl font-bold text-white mb-2">Session Ended</h1>
          <p className="text-slate-400">Thank you for completing this EMDR session</p>
          <div className="mt-6 p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
            <p className="text-slate-300 text-sm">You can now close this window</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Status bar */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
        <div className="text-sm text-slate-400">
          {status === 'active' ? (
            <span className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Session active
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
              Paused
            </span>
          )}
        </div>
        <div className="text-xs text-slate-500">Code: {code}</div>
      </div>

      {/* BLS Display - full viewport except for tap-to-start overlay */}
      <div className="flex-1 flex items-center justify-center relative">
        {!audioInitialized && (
          <button
            onClick={handleStart}
            className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 hover:bg-black/60 transition-colors"
          >
            <div className="text-center">
              <div className="text-6xl mb-4">👆</div>
              <p className="text-white text-xl font-semibold">Tap to Begin</p>
              <p className="text-slate-400 text-sm mt-2">Enable audio and start the session</p>
            </div>
          </button>
        )}

        {status === 'active' && (
          <BLSEngine config={config} isRunning={audioInitialized} />
        )}

        {status === 'paused' && (
          <div className="text-center z-30">
            <div className="text-6xl mb-4">⏸</div>
            <p className="text-white text-xl font-semibold">Session Paused</p>
            <p className="text-slate-400 text-sm mt-2">Waiting for therapist to resume</p>
          </div>
        )}
      </div>
    </div>
  );
}
