'use client';

import { useRef, useState, useEffect } from 'react';
import { halfPeriodMs, easeInOutSine } from '@/lib/bls-engine';
import type { BLSConfig } from '@/lib/types';

type BLSState = 'idle' | 'running' | 'paused';

export function useBLSEngine(config: BLSConfig) {
  const [state, setState] = useState<BLSState>('idle');
  const [side, setSide] = useState<'left' | 'right'>('left');
  const [position, setPosition] = useState(0);

  const positionRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (state !== 'running') return;

    const animate = () => {
      const elapsed = performance.now() - startTimeRef.current;
      const halfPeriod = halfPeriodMs(config.speed_hz);
      const fullPeriod = halfPeriod * 2;
      const cycleProgress = (elapsed % fullPeriod) / fullPeriod;

      // Calculate position (0 to 1 and back to 0)
      let pos: number;
      if (cycleProgress < 0.5) {
        pos = easeInOutSine(cycleProgress * 2);
      } else {
        pos = 1 - easeInOutSine((cycleProgress - 0.5) * 2);
      }

      setPosition(pos);

      // Update side
      const newSide = cycleProgress < 0.5 ? 'left' : 'right';
      setSide(newSide);

      // Continue animation
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    startTimeRef.current = performance.now();
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [state, config.speed_hz]);

  // Apply position to DOM
  useEffect(() => {
    if (!positionRef.current) return;
    const dotWidth = positionRef.current.offsetWidth || 40;
    const containerWidth = positionRef.current.parentElement?.offsetWidth || 800;
    const maxTranslate = Math.max(containerWidth - dotWidth, 0);
    const translatePx = position * maxTranslate;
    positionRef.current.style.transform = `translateX(${translatePx}px)`;
  }, [position]);

  return {
    state,
    side,
    config,
    positionRef,
    start: () => setState('running'),
    stop: () => setState('idle'),
    pause: () => setState('paused'),
    resume: () => setState('running'),
    elapsedMs: 0,
  };
}
