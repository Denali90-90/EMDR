'use client';

import { useEffect } from 'react';
import { useBLSEngine } from '@/hooks/useBLSEngine';
import { useAudioEngine } from '@/hooks/useAudioEngine';
import { MovingDot } from './MovingDot';
import { SideFlash } from './SideFlash';
import { ImageSequence } from './ImageSequence';
import { HandTapCue } from './HandTapCue';
import type { BLSConfig } from '@/lib/types';

interface BLSEngineProps {
  config: BLSConfig;
  isRunning: boolean;
  onStart?: () => void;
  onAudioInit?: (initFn: () => void) => void;
  fullscreen?: boolean;
}

export function BLSEngine({ config, isRunning, onStart, onAudioInit, fullscreen = true }: BLSEngineProps) {
  const engine = useBLSEngine(config);
  const { initAudio } = useAudioEngine(config, engine.side);

  // Start/stop RAF loop based on isRunning prop
  useEffect(() => {
    if (isRunning && engine.state === 'idle') {
      engine.start();
      onStart?.();
    } else if (!isRunning && engine.state === 'running') {
      engine.stop();
    }
  }, [isRunning, engine.state, engine.start, engine.stop, onStart]);

  // Expose audio init to parent
  useEffect(() => {
    onAudioInit?.(initAudio);
  }, [initAudio, onAudioInit]);

  const containerClass = fullscreen
    ? 'w-screen h-screen fixed inset-0'
    : 'w-full h-full';

  const renderMode = () => {
    switch (config.visual_mode) {
      case 'moving_dot':
        return <MovingDot positionRef={engine.positionRef} config={config} />;
      case 'side_flash':
        return <SideFlash side={engine.side} config={config} />;
      case 'image_sequence':
        return <ImageSequence side={engine.side} config={config} />;
      case 'hand_tap':
        return <HandTapCue side={engine.side} config={config} />;
      default:
        return null;
    }
  };

  return (
    <div className={`${containerClass} bg-slate-950 bls-display relative`}>
      {renderMode()}
      {/* Debug indicator */}
      <div className="absolute top-4 right-4 bg-black/70 px-4 py-2 rounded text-white text-sm font-mono">
        <div>Side: <span className="text-cyan-400 font-bold">{engine.side}</span></div>
        <div>State: <span className="text-cyan-400 font-bold">{engine.state}</span></div>
      </div>
    </div>
  );
}
