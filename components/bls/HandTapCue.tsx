'use client';

import type { BLSConfig } from '@/lib/types';

interface HandTapCueProps {
  side: 'left' | 'right';
  config: BLSConfig;
}

export function HandTapCue({ side, config }: HandTapCueProps) {
  const isLeft = side === 'left';

  return (
    <div className="relative w-full h-full flex items-center justify-between bg-black px-12 gap-8">
      {/* Left */}
      <div
        className={`flex-1 flex flex-col items-center justify-center transition-all duration-100 py-12 rounded-xl ${
          isLeft ? 'bg-amber-500/40 scale-105' : 'bg-slate-800/20 scale-95'
        }`}
      >
        <div className="text-9xl mb-6 animate-pulse" style={{ animationDuration: isLeft ? '0.5s' : '2s' }}>
          👐
        </div>
        <p className={`text-2xl font-bold tracking-wider ${isLeft ? 'text-white' : 'text-slate-600'}`}>
          {isLeft ? 'TAP LEFT' : 'wait'}
        </p>
      </div>

      {/* Right */}
      <div
        className={`flex-1 flex flex-col items-center justify-center transition-all duration-100 py-12 rounded-xl ${
          !isLeft ? 'bg-cyan-500/40 scale-105' : 'bg-slate-800/20 scale-95'
        }`}
      >
        <div className="text-9xl mb-6 animate-pulse" style={{ animationDuration: !isLeft ? '0.5s' : '2s' }}>
          👐
        </div>
        <p className={`text-2xl font-bold tracking-wider ${!isLeft ? 'text-white' : 'text-slate-600'}`}>
          {!isLeft ? 'TAP RIGHT' : 'wait'}
        </p>
      </div>
    </div>
  );
}
