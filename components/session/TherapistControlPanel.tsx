'use client';

import { useState } from 'react';
import type { BLSConfig } from '@/lib/types';

interface TherapistControlPanelProps {
  config: BLSConfig;
  status: 'pending' | 'active' | 'paused' | 'ended';
  onConfigChange: (config: Partial<BLSConfig>) => void;
  onStatusChange: (status: 'active' | 'paused' | 'ended') => void;
}

export default function TherapistControlPanel({
  config,
  status,
  onConfigChange,
  onStatusChange,
}: TherapistControlPanelProps) {
  const [sudRating, setSudRating] = useState<number | null>(null);
  const [notes, setNotes] = useState('');

  const visualModes = [
    { id: 'moving_dot', label: '●', title: 'Moving Dot' },
    { id: 'side_flash', label: '◮', title: 'Side Flash' },
    { id: 'image_sequence', label: '🖼', title: 'Images' },
    { id: 'hand_tap', label: '✋', title: 'Hand Tap' },
  ];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 space-y-6">
      {/* Session Status Control */}
      <div>
        <h3 className="text-sm font-semibold text-white mb-3">Session Control</h3>
        <div className="flex gap-2">
          <button
            onClick={() => onStatusChange('active')}
            disabled={status === 'ended'}
            className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-colors ${
              status === 'active'
                ? 'bg-green-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            ▶ Start
          </button>
          <button
            onClick={() => onStatusChange('paused')}
            disabled={status === 'ended'}
            className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-colors ${
              status === 'paused'
                ? 'bg-yellow-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            ⏸ Pause
          </button>
          <button
            onClick={() => onStatusChange('ended')}
            className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-colors ${
              status === 'ended'
                ? 'bg-red-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            ⏹ End
          </button>
        </div>
      </div>

      {/* Speed Control */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-semibold text-white">Speed</label>
          <span className="text-cyan-400 font-mono">{config.speed_hz.toFixed(1)} Hz</span>
        </div>
        <input
          type="range"
          min="0.5"
          max="3.0"
          step="0.1"
          value={config.speed_hz}
          onChange={(e) => onConfigChange({ speed_hz: parseFloat(e.target.value) })}
          className="w-full accent-cyan-600"
        />
      </div>

      {/* Visual Mode Selection */}
      <div>
        <label className="text-sm font-semibold text-white mb-2 block">Visual Mode</label>
        <div className="grid grid-cols-4 gap-2">
          {visualModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onConfigChange({ visual_mode: mode.id as any })}
              title={mode.title}
              className={`py-3 rounded-lg font-bold text-lg transition-colors ${
                config.visual_mode === mode.id
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Audio Toggle */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-white">Audio Enabled</label>
        <button
          onClick={() => onConfigChange({ audio_enabled: !config.audio_enabled })}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            config.audio_enabled
              ? 'bg-green-600/20 text-green-400 border border-green-600'
              : 'bg-slate-800 text-slate-400 border border-slate-700'
          }`}
        >
          {config.audio_enabled ? '🔊 On' : '🔇 Off'}
        </button>
      </div>

      {/* Volume Control */}
      {config.audio_enabled && (
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-white">Volume</label>
            <span className="text-cyan-400 font-mono">{Math.round(config.audio_volume * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={config.audio_volume}
            onChange={(e) => onConfigChange({ audio_volume: parseFloat(e.target.value) })}
            className="w-full accent-cyan-600"
          />
        </div>
      )}

      {/* SUD Rating */}
      <div>
        <label className="text-sm font-semibold text-white mb-2 block">SUD Rating</label>
        <div className="grid grid-cols-11 gap-1">
          {Array.from({ length: 11 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setSudRating(i)}
              className={`py-2 rounded text-xs font-semibold transition-colors ${
                sudRating === i
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {i}
            </button>
          ))}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="text-sm font-semibold text-white mb-2 block">Session Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Document observations, client responses, triggers..."
          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:border-cyan-500 focus:outline-none resize-none h-20"
        />
      </div>
    </div>
  );
}
