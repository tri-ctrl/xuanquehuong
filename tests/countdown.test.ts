import { it, expect } from 'vitest';
import { countdown, opening, closing } from '../src/lib/countdown';
it('follows the UAE opening and closing, rounding partial seconds up', () => {
  expect(opening).toBe(Date.UTC(2027, 0, 16, 10));
  expect(closing).toBe(Date.UTC(2027, 0, 16, 16));
  expect(countdown(opening - 90061000).units).toEqual([1, 1, 1, 1]);
  expect(countdown(opening - 1).units).toEqual([0, 0, 0, 1]);
  expect(countdown(opening).state).toBe('live');
  expect(countdown(closing - 1).state).toBe('live');
  expect(countdown(closing).state).toBe('completed');
});
