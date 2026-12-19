import { describe, it, expect } from 'vitest';
import {
  configure,
  csv,
  draw,
  format,
  fresh,
  keyFor,
  parseExclusions,
  persist,
  randomIndex,
  remaining,
  restore,
} from '../src/lib/stage/session';

const base = fresh('draw');
describe('pool rules', () => {
  it('rejects out-of-range samples before indexing', () => {
    const words = [4294967295, 4294967294, 8];
    expect(randomIndex(10, () => words.shift()!)).toBe(8);
    expect(words).toHaveLength(0);
    expect(() => randomIndex(0)).toThrow();
  });
  it('validates integral ranges, exclusions and the 10000 boundary', () => {
    expect(parseExclusions('001, 4 5')).toEqual([1, 4, 5]);
    expect(() => parseExclusions('4,x')).toThrow();
    for (const invalid of [
      { min: 101 },
      { min: -1 },
      { max: 1.2 },
      { max: 10001 },
      { excluded: [9, 9] },
      { excluded: [101] },
      { max: 1, excluded: [1] },
      { duration: NaN },
      { prize: '  ' },
    ]) {
      expect(() => configure(base, { ...base.settings, ...invalid })).toThrow();
    }
    expect(
      remaining(
        configure(base, { ...base.settings, max: 10001, excluded: [10] }),
      ),
    ).toHaveLength(10000);
  });
  it('locks the pool while allowing new prizes, resets explicitly', () => {
    let s = configure(base, { ...base.settings, max: 3, excluded: [1, 3] });
    s = draw(s);
    expect(s.history[0].number).toBe(2);
    expect(() => configure(s, { ...s.settings, max: 4 })).toThrow();
    expect(configure(s, { ...s.settings, prize: 'A' }).history[0].prize).toBe(
      base.settings.prize,
    );
    expect(fresh(s.game, s.settings).history).toEqual([]);
    expect(format(2, 3)).toBe('002');
  });
  it.each(['draw', 'loto'] as const)('exhausts %s without repeats', (game) => {
    let s = fresh(game);
    const numbers = remaining(s);
    for (const _ of numbers) s = draw(s);
    expect(new Set(s.history.map((r) => r.number))).toEqual(new Set(numbers));
    expect(() => draw(s)).toThrow();
  });
});
describe('durability', () => {
  it('restores the paper Loto board independently of Lucky Draw on one MC laptop', () => {
    const snapshots = new Map<string, string>();
    const storage = {
      getItem: (key: string) => snapshots.get(key) ?? null,
      setItem: (key: string, value: string) => snapshots.set(key, value),
    };
    const winners = draw(base);
    const round = fresh('loto');
    const calls = draw(
      draw(
        configure(round, {
          ...round.settings,
          min: 10,
          max: 30,
          interval: 5,
          sound: true,
        }),
      ),
    );
    persist(storage, null, winners);
    const raw = persist(storage, null, calls);
    expect(restore('loto', storage.getItem(keyFor('loto')))).toEqual(calls);
    persist(storage, raw, fresh('loto', calls.settings));
    expect(restore('draw', storage.getItem(keyFor('draw')))).toEqual(winners);
    expect(restore('loto', storage.getItem(keyFor('loto'))).history).toEqual(
      [],
    );
  });

  it('round trips, detects stale writers and fails on blocked writes', () => {
    let data: string | null = null;
    const storage = {
      getItem: () => data,
      setItem: (_: string, value: string) => {
        data = value;
      },
    };
    const s = draw(base);
    persist(storage, null, s);
    expect(restore('draw', data)).toEqual(s);
    expect(() => persist(storage, null, base)).toThrow();
    expect(() =>
      persist(
        {
          ...storage,
          setItem() {
            throw Error();
          },
        },
        data,
        draw(s),
      ),
    ).toThrow();
    expect(restore('draw', data)).toEqual(s);
  });
  it('rejects malformed, incompatible and impossible snapshots', () => {
    const s = draw(base);
    for (const invalid of [
      '{',
      'null',
      '{}',
      JSON.stringify({ ...s, game: 'loto' }),
      JSON.stringify({ ...s, history: s.history.concat(s.history) }),
      JSON.stringify({ ...s, settings: { ...s.settings, sound: 1 } }),
      JSON.stringify({ ...s, history: [{ ...s.history[0], number: 0 }] }),
    ])
      expect(() => restore('draw', invalid)).toThrow();
  });
  it('quotes CSV and defuses spreadsheet formulas', () => {
    const s = draw(
      configure(base, { ...base.settings, max: 1, prize: '=SUM(1,2)"' }),
    );
    expect(csv(s)).toContain(`1,001,"'=SUM(1,2)""",` + s.history[0].time);
  });
});
