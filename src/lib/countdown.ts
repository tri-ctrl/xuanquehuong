export const opening = Date.parse('2027-01-16T14:00:00+04:00');
export const closing = Date.parse('2027-01-16T20:00:00+04:00');
export function countdown(now: number) {
  if (now >= closing) return { state: 'completed' } as const;
  if (now >= opening) return { state: 'live' } as const;
  const seconds = Math.ceil((opening - now) / 1000);
  return {
    state: 'upcoming',
    units: [
      Math.floor(seconds / 86400),
      Math.floor(seconds / 3600) % 24,
      Math.floor(seconds / 60) % 60,
      seconds % 60,
    ],
  } as const;
}
