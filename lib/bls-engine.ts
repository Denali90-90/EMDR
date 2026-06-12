// Pure math functions for BLS timing and easing

export function halfPeriodMs(hz: number): number {
  return (1 / hz) * 500;
}

export function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

export function panTimestamps(
  hz: number,
  startTime: number,
  count: number
): Array<{ side: 'left' | 'right'; time: number }> {
  const timestamps: Array<{ side: 'left' | 'right'; time: number }> = [];
  const halfPeriod = halfPeriodMs(hz) / 1000;

  for (let i = 0; i < count; i++) {
    const time = startTime + i * halfPeriod;
    timestamps.push({ side: i % 2 === 0 ? 'left' : 'right', time });
  }

  return timestamps;
}
