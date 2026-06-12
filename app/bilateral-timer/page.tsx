'use client';

import { useState, useRef, useEffect } from 'react';

export default function BilateralTimer() {
  const [tempo, setTempo] = useState(60);
  const [minutes, setMinutes] = useState(3);
  const [remaining, setRemaining] = useState(3 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [side, setSide] = useState<'left' | 'right'>('right');

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastTickRef = useRef<number>(0);

  const format = (seconds: number) => {
    const min = Math.floor(seconds / 60).toString().padStart(2, '0');
    const sec = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
  };

  const handlePulse = () => {
    setSide((s) => (s === 'left' ? 'right' : 'left'));
  };

  const tick = () => {
    const now = performance.now();
    const elapsed = lastTickRef.current ? (now - lastTickRef.current) / 1000 : 0;
    lastTickRef.current = now;

    setRemaining((prev) => {
      const newRemaining = Math.max(0, prev - elapsed);
      if (newRemaining <= 0) {
        setIsRunning(false);
      }
      return newRemaining;
    });
    handlePulse();
  };

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      lastTickRef.current = 0;
      return;
    }

    lastTickRef.current = performance.now();
    intervalRef.current = setInterval(tick, (60000 / tempo / 2));

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, tempo]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setRemaining(minutes * 60);
    setSide('right');
  };

  const handleMinutesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMinutes = Math.max(1, Math.min(20, Number(e.target.value)));
    setMinutes(newMinutes);
    setRemaining(newMinutes * 60);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">
            Wellness tooling
          </p>
          <h1 className="text-4xl font-bold">Bilateral Pacing</h1>
          <p className="text-slate-400 mt-2">Kept simple. Protocol: alternating bilateral stimulation.</p>
        </div>

        {/* Visual Pulse */}
        <div className="mb-8 flex gap-6 justify-center items-center h-24">
          <div
            className={`w-16 h-16 rounded-full transition-all duration-300 ${
              side === 'left'
                ? 'bg-blue-500 shadow-lg shadow-blue-500/50 scale-110'
                : 'bg-slate-700'
            }`}
            aria-label="Left pulse"
          />
          <div
            className={`w-16 h-16 rounded-full transition-all duration-300 ${
              side === 'right'
                ? 'bg-blue-500 shadow-lg shadow-blue-500/50 scale-110'
                : 'bg-slate-700'
            }`}
            aria-label="Right pulse"
          />
        </div>

        {/* Controls */}
        <div className="bg-slate-900 rounded-lg border border-slate-800 p-6 space-y-6">
          <p className="text-xs text-slate-500 text-center">
            Prototype only. Not medical advice. Consult a clinician.
          </p>

          {/* Tempo Control */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-medium">Tempo (BPM)</label>
              <span className="text-lg font-bold text-blue-400">{tempo}</span>
            </div>
            <input
              type="range"
              min="30"
              max="120"
              value={tempo}
              onChange={(e) => setTempo(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>30</span>
              <span>120</span>
            </div>
          </div>

          {/* Duration Control */}
          <div>
            <label className="text-sm font-medium block mb-2">Duration (minutes)</label>
            <input
              type="number"
              min="1"
              max="20"
              value={minutes}
              onChange={handleMinutesChange}
              className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white"
            />
          </div>

          {/* Timer Display */}
          <div className="text-center py-4 bg-slate-800 rounded border border-slate-700">
            <p className="text-5xl font-bold font-mono tracking-tighter">{format(remaining)}</p>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={handleStart}
              disabled={isRunning}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded font-medium transition-colors"
            >
              Start
            </button>
            <button
              onClick={handlePause}
              disabled={!isRunning}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed rounded font-medium transition-colors"
            >
              Pause
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded font-medium transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
