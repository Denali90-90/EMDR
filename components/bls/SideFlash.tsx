'use client';

import type { BLSConfig } from '@/lib/types';

interface SideFlashProps {
  side: 'left' | 'right';
  config: BLSConfig;
}

export function SideFlash({ side, config }: SideFlashProps) {
  return (
    <div className="relative w-full h-full flex">
      {/* Left side */}
      <div
        className="flex-1 transition-opacity duration-100"
        style={{
          backgroundColor: side === 'left' ? config.flash_color : 'transparent',
          opacity: side === 'left' ? 0.8 : 0,
        }}
        aria-label="Left flash"
      />

      {/* Right side */}
      <div
        className="flex-1 transition-opacity duration-100"
        style={{
          backgroundColor: side === 'right' ? config.flash_color : 'transparent',
          opacity: side === 'right' ? 0.8 : 0,
        }}
        aria-label="Right flash"
      />
    </div>
  );
}
