'use client';

import type { BLSConfig } from '@/lib/types';

interface ImageSequenceProps {
  side: 'left' | 'right';
  config: BLSConfig;
}

export function ImageSequence({ side, config }: ImageSequenceProps) {
  const isLeft = side === 'left';

  return (
    <div className="relative w-full h-full flex overflow-hidden bg-black">
      {/* Left side */}
      <div
        className={`flex-1 flex items-center justify-center transition-all duration-100 ${
          isLeft ? 'bg-emerald-500/80' : 'bg-slate-900/20'
        }`}
      >
        <div className="text-center">
          <div className="text-7xl mb-4">🌿</div>
          <p className={`text-xl font-semibold ${isLeft ? 'text-white' : 'text-slate-500'}`}>
            {isLeft ? 'FOCUS LEFT' : ''}
          </p>
        </div>
      </div>

      {/* Right side */}
      <div
        className={`flex-1 flex items-center justify-center transition-all duration-100 ${
          !isLeft ? 'bg-blue-500/80' : 'bg-slate-900/20'
        }`}
      >
        <div className="text-center">
          <div className="text-7xl mb-4">🌊</div>
          <p className={`text-xl font-semibold ${!isLeft ? 'text-white' : 'text-slate-500'}`}>
            {!isLeft ? 'FOCUS RIGHT' : ''}
          </p>
        </div>
      </div>
    </div>
  );
}
