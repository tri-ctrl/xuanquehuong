export type Game = 'draw' | 'loto';
export interface Settings {
  min: number;
  max: number;
  excluded: number[];
  digits: number;
  prize: string;
  duration: number;
  sound: boolean;
  interval: number;
}
export interface Result {
  number: number;
  prize: string;
  time: string;
}
export interface Session {
  game: Game;
  settings: Settings;
  history: Result[];
}
export const keyFor = (game: Game) => 'xqh2027.v1.' + game;
export const format = (number: number, digits: number) =>
  String(number).padStart(digits, '0');

export function fresh(
  game: Game,
  settings: Settings = {
    min: 1,
    max: game === 'draw' ? 100 : 90,
    excluded: [],
    digits: game === 'draw' ? 3 : 1,
    prize: game === 'draw' ? 'Giải may mắn' : 'Lô tô',
    duration: 2,
    sound: false,
    interval: 0,
  },
): Session {
  validate(game, settings);
  return { game, settings, history: [] };
}

const inRange = (n: number, min: number, max: number) =>
  Number.isInteger(n) && n >= min && n <= max;
const validPrize = (s: string) =>
  typeof s === 'string' &&
  s.trim().length > 0 &&
  s.length <= 48 &&
  !/[\r\n]/.test(s);
export function validate(game: Game, s: Settings) {
  const limit = game === 'draw' ? 999999 : 100;
  if (!inRange(s.min, 0, limit) || !inRange(s.max, s.min, limit))
    throw Error(
      'Chọn khoảng số nguyên từ 0 đến ' +
        limit +
        ', số cuối không nhỏ hơn số đầu.',
    );
  if (
    !Array.isArray(s.excluded) ||
    s.excluded.some((n) => !inRange(n, s.min, s.max)) ||
    new Set(s.excluded).size !== s.excluded.length ||
    (game === 'loto' && s.excluded.length)
  )
    throw Error('Số loại trừ phải thuộc khoảng vé và không được lặp.');
  if (!inRange(s.max - s.min + 1 - s.excluded.length, 1, 10000))
    throw Error('Cần từ 1 đến 10.000 vé hợp lệ.');
  if (
    !inRange(s.digits, 1, 6) ||
    !validPrize(s.prize) ||
    typeof s.sound !== 'boolean' ||
    !Number.isFinite(s.duration) ||
    s.duration < 0.3 ||
    s.duration > 15 ||
    (s.interval !== 0 && !inRange(s.interval, 2, 120))
  )
    throw Error(
      'Kiểm tra tên giải, số chữ số, thời gian hiện số và khoảng nghỉ.',
    );
  if (
    (game === 'draw' && s.interval !== 0) ||
    (game === 'loto' && s.digits !== 1)
  )
    throw Error('Cài đặt không phù hợp với trò chơi.');
}
export function parseExclusions(text: string) {
  if (!text.trim()) return [];
  if (!/^\d+(?:[\s,;]+\d+)*$/.test(text.trim()))
    throw Error('Nhập các số loại trừ cách nhau bằng dấu phẩy.');
  return text
    .trim()
    .split(/[\s,;]+/)
    .map(Number);
}
export function configure(session: Session, next: Settings): Session {
  validate(session.game, next);
  const s = session.settings;
  if (
    session.history.length &&
    (next.min !== s.min ||
      next.max !== s.max ||
      next.digits !== s.digits ||
      next.excluded.join() !== s.excluded.join())
  )
    throw Error('Đã khóa dãy số sau lượt đầu tiên.');
  return { ...session, settings: next };
}

export function remaining(session: Session) {
  const { min, max, excluded } = session.settings;
  const skip = new Set(excluded);
  for (const result of session.history) skip.add(result.number);
  const pool: number[] = [];
  for (let n = min; n <= max; n++) if (!skip.has(n)) pool.push(n);
  return pool;
}
export function randomIndex(
  size: number,
  word = () => crypto.getRandomValues(new Uint32Array(1))[0],
) {
  if (!inRange(size, 1, 10000)) throw Error('Không còn số để quay.');
  // Discard the incomplete bucket at the top of the 32-bit range.
  const bound = 2 ** 32 - (2 ** 32 % size);
  let value = word();
  while (value >= bound) value = word();
  return value % size;
}
export function draw(session: Session): Session {
  const pool = remaining(session);
  const number = pool[randomIndex(pool.length)];
  const result = {
    number,
    prize: session.settings.prize,
    time: new Date().toISOString(),
  };
  return { ...session, history: [...session.history, result] };
}

export function restore(game: Game, raw: string | null): Session {
  if (raw === null) return fresh(game);
  const data: Session = JSON.parse(raw);
  if (data.game !== game || !Array.isArray(data.history))
    throw Error('Sai phiên chơi.');
  validate(game, data.settings);
  const eligible = new Set(remaining(fresh(game, data.settings)));
  for (const r of data.history) {
    if (
      !eligible.delete(r.number) ||
      !validPrize(r.prize) ||
      typeof r.time !== 'string' ||
      new Date(r.time).toISOString() !== r.time
    )
      throw Error('Lịch sử không hợp lệ.');
  }
  return data;
}

// Compare with the exact loaded snapshot while holding the game's Web Lock.
export function persist(
  storage: Pick<Storage, 'getItem' | 'setItem'>,
  previous: string | null,
  next: Session,
) {
  const key = keyFor(next.game);
  if (storage.getItem(key) !== previous) throw Error('Dữ liệu đã thay đổi.');
  const raw = JSON.stringify(next);
  storage.setItem(key, raw);
  return raw;
}

export function csv(session: Session) {
  const quote = (v: string) =>
    '"' + v.replace(/^(?=\s*[=+@-])/, "'").replaceAll('"', '""') + '"';
  const rows = session.history.map((r, i) =>
    [
      i + 1,
      format(r.number, session.settings.digits),
      quote(r.prize),
      r.time,
    ].join(','),
  );
  return '\ufeffThứ tự,Số,Tên giải,Thời gian (UTC)\r\n' + rows.join('\r\n');
}
