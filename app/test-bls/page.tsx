'use client';

import { useState, useRef } from 'react';
import { BLSEngine } from '@/components/bls/BLSEngine';
import type { BLSConfig, VisualMode } from '@/lib/types';

const DEFAULT_CONFIG: BLSConfig = {
  visual_mode: 'moving_dot',
  speed_hz: 1.5,
  audio_enabled: true,
  audio_tone_hz_left: 440,
  audio_tone_hz_right: 440,
  audio_volume: 0.6,
  dot_color: '#3b82f6',
  dot_size: 'medium',
  flash_color: '#ffffff',
  image_category: 'neutral',
  custom_image_ids: [],
};

export default function TestBLS() {
  const [isRunning, setIsRunning] = useState(false);
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const audioInitRef = useRef<(() => void) | null>(null);

  const handleStart = () => {
    audioInitRef.current?.();
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const updateMode = (mode: VisualMode) => {
    setConfig((prev) => ({ ...prev, visual_mode: mode }));
  };

  const updateSpeed = (speed: number) => {
    setConfig((prev) => ({ ...prev, speed_hz: speed }));
  };

  const toggleAudio = () => {
    setConfig((prev) => ({ ...prev, audio_enabled: !prev.audio_enabled }));
  };

  return (
    <div className="flex h-screen bg-slate-950">
      {/* BLS Display */}
      <div className="flex-1">
        <BLSEngine
          config={config}
          isRunning={isRunning}
          onAudioInit={(fn) => {
            audioInitRef.current = fn;
          }}
          fullscreen={false}
        />
      </div>

      {/* Controls */}
      <div className="w-80 bg-slate-900 border-l border-slate-800 p-6 flex flex-col gap-6 overflow-auto">
        <h2 className="text-xl font-bold text-white">BLS Test Controls</h2>

        {/* Mode Selector */}
        <div>
          <label className="block text-sm text-slate-300 mb-3">Visual Mode</label>
          <div className="flex flex-col gap-2">
            {['moving_dot', 'side_flash', 'image_sequence', 'hand_tap'].map((mode) => (
              <button
                key={mode}
                onClick={() => updateMode(mode as VisualMode)}
                className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                  config.visual_mode === mode
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {mode.replace('_', ' ').toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Speed Control */}
        <div>
          <label className="block text-sm text-slate-300 mb-3">
            Speed: <span className="text-blue-400 font-semibold">{config.speed_hz.toFixed(2)} Hz</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={config.speed_hz}
            onChange={(e) => updateSpeed(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="text-xs text-slate-500 mt-2 flex justify-between">
            <span>0.5 Hz</span>
            <span>3 Hz</span>
          </div>
        </div>

        {/* Audio Toggle */}
        <div>
          <label className="flex items-center gap-3 text-sm text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.audio_enabled}
              onChange={toggleAudio}
              className="w-4 h-4"
            />
            <span>Audio Enabled</span>
          </label>
        </div>

        {/* Start/Stop Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            onClick={handleStart}
            disabled={isRunning}
            className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-500 disabled:bg-green-800 disabled:opacity-50 rounded font-semibold text-white transition-colors"
          >
            ▶ Start
          </button>
          <button
            onClick={handleStop}
            disabled={!isRunning}
            className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-500 disabled:bg-red-800 disabled:opacity-50 rounded font-semibold text-white transition-colors"
          >
            ⏹ Stop
          </button>
        </div>

        {/* Info */}
        <div className="text-xs text-slate-500 pt-4 border-t border-slate-700">
          <p className="mb-2">
            <strong>Tips:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Click Start to begin the RAF animation</li>
            <li>Click Start again to initialize audio (required for first play)</li>
            <li>Adjust speed and mode while running</li>
            <li>Audio tones alternate left-right stereo</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
