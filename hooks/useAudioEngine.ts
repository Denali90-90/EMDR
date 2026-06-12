'use client';

import { useRef, useCallback, useEffect } from 'react';
import { halfPeriodMs } from '@/lib/bls-engine';
import type { BLSConfig } from '@/lib/types';

export function useAudioEngine(config: BLSConfig, side: 'left' | 'right') {
  const contextRef = useRef<AudioContext | null>(null);
  const isInitializedRef = useRef(false);
  const lastScheduleTimeRef = useRef<number>(0);

  const initAudio = useCallback(() => {
    if (isInitializedRef.current) return;

    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      contextRef.current = audioContext;
      isInitializedRef.current = true;
    } catch (err) {
      console.error('Failed to initialize AudioContext:', err);
    }
  }, []);

  // Create a high-quality tone with envelope
  const playTone = useCallback(
    (frequency: number, panValue: number, startTime: number, durationSecs: number) => {
      if (!contextRef.current || !config.audio_enabled) return;

      const ctx = contextRef.current;

      try {
        // Create oscillator with triangle wave (sounds better than sine)
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.value = frequency;

        // Create gain nodes for smooth envelope
        const gainNode = ctx.createGain();
        const masterGain = ctx.createGain();
        const panNode = ctx.createStereoPanner();

        // Smooth attack/release envelope (5ms attack, 5ms release)
        const attackTime = 0.005;
        const releaseTime = 0.005;
        const sustainLevel = config.audio_volume * 0.8; // Slightly reduced for clarity

        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(sustainLevel, startTime + attackTime);
        gainNode.gain.setValueAtTime(sustainLevel, startTime + durationSecs - releaseTime);
        gainNode.gain.linearRampToValueAtTime(0, startTime + durationSecs);

        // Pan stereo
        panNode.pan.value = panValue; // -1 = left, 1 = right

        // Connect nodes
        osc.connect(gainNode);
        gainNode.connect(panNode);
        panNode.connect(ctx.destination);

        // Start and stop
        osc.start(startTime);
        osc.stop(startTime + durationSecs);
      } catch (err) {
        console.error('Failed to play tone:', err);
      }
    },
    [config.audio_enabled, config.audio_volume]
  );

  // Schedule tones based on side changes
  useEffect(() => {
    if (!isInitializedRef.current || !contextRef.current) return;

    const ctx = contextRef.current;
    const halfPeriodSecs = halfPeriodMs(config.speed_hz) / 1000;
    const toneFreq = side === 'left' ? config.audio_tone_hz_left : config.audio_tone_hz_right;
    const panValue = side === 'left' ? -0.8 : 0.8; // Full stereo separation
    const toneDuration = halfPeriodSecs * 0.4; // 40% of half-period

    // Schedule 30ms ahead to eliminate latency
    const scheduleAhead = 0.03;
    const scheduleTime = ctx.currentTime + scheduleAhead;

    // Avoid scheduling the same tone twice
    if (scheduleTime - lastScheduleTimeRef.current > 0.05) {
      playTone(toneFreq, panValue, scheduleTime, toneDuration);
      lastScheduleTimeRef.current = scheduleTime;
    }
  }, [side, config.speed_hz, config.audio_tone_hz_left, config.audio_tone_hz_right, playTone]);

  return { initAudio };
}
