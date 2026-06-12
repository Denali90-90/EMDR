'use client';

import React from 'react';
import type { BLSConfig } from '@/lib/types';

interface MovingDotProps {
  positionRef: React.RefObject<HTMLDivElement>;
  config: BLSConfig;
}

export function MovingDot({ positionRef, config }: MovingDotProps) {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-10 h-10',
    large: 'w-14 h-14',
  };

  return (
    <div className="relative w-full h-full flex items-center overflow-hidden bg-slate-900">
      <div
        ref={positionRef}
        className={`absolute rounded-full bls-mover ${sizeClasses[config.dot_size]}`}
        style={{ backgroundColor: config.dot_color }}
        aria-label="BLS dot"
      />
    </div>
  );
}
