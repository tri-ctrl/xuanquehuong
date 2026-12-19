import { presentation } from './presentation';
import { announce, celebrate, roll, unlock } from './sound';
import { paintBoard } from './loto';
import {
  configure,
  csv,
  draw,
  format,
  fresh,
  parseExclusions,
  remaining,
  type Game,
  type Session,
} from './session';
import { openSession } from './storage';

const get = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T;
const button = (id: string) => get<HTMLButtonElement>(id);
const input = (id: string) => get<HTMLInputElement>(id);
const dialog = (id: string) => get<HTMLDialogElement>(id);
const stage = get('stage');
const game = stage.dataset.game as Game;
const loto = game === 'loto';
const number = get('number');
const notice = get('notice');
let session = fresh(game);
let blocked = true;
let damaged = false;
let rolling = false;
let left = 0;
let running = false;
let timer: number | undefined;
function pause() {
  running = false;
  clearTimeout(timer);
}
function schedule() {
  clearTimeout(timer);
  if (!running || rolling) return;
  if (!left || blocked || document.hidden) {
    pause();
    controls();
    return;
  }
  timer = window.setTimeout(reveal, session.settings.interval * 1000);
}
function toggleAuto() {
  if (!loto || !session.settings.interval || blocked || !left) return;
  if (running) pause();
  else {
    if (session.settings.sound) unlock();
    running = true;
    schedule();
  }
  controls();
}
if (loto) {
  button('pause').onclick = toggleAuto;
  button('kinh').onclick = () => {
    pause();
    controls();
    if (session.settings.sound) celebrate();
    dialog('celebrate').showModal();
  };
  input('automatic').onchange = () => {
    input('interval').disabled = !input('automatic').checked;
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pause();
      controls();
    }
  });
}
window.addEventListener('pagehide', pause);

const save = openSession(
  game,
  (s) => {
    session = s;
    blocked = false;
    render();
  },
  (reason, raw) => {
    blocked = true;
    pause();
    get('warning').textContent = reason;
    get('warning').hidden = false;
    damaged = raw !== undefined;
    if (raw !== undefined) {
      button('backup').hidden = false;
      button('backup').onclick = () => download(raw, 'txt', 'text/plain');
    }
    controls();
  },
);

function commit(next: Session) {
  if (!save(next)) return false;
  session = next;
  return true;
}
function controls() {
  const disabled = blocked || rolling;
  if (loto) {
    const automatic = !!session.settings.interval;
    button('pause').disabled = !automatic || blocked || !left;
    button('pause').textContent = running ? 'Tạm dừng' : 'Tiếp tục';
    button('kinh').disabled = disabled || !session.history.length;
    if (!rolling && left)
      notice.textContent = automatic
        ? running
          ? 'Tự động · nghỉ ' + session.settings.interval + ' giây'
          : 'Tự động đã dừng · Chọn Tiếp tục để gọi'
        : 'Gọi thủ công';
  }
  const empty = session.history.length === 0;
  button('draw').disabled = disabled || !left;
  button('settings').disabled = button('sound').disabled = disabled;
  button('reset').disabled = disabled && !damaged;
  button('export').disabled = button('history').disabled = empty || rolling;
  button('repeat').disabled = disabled || empty;
  button('sound').textContent = session.settings.sound
    ? 'Tắt âm thanh'
    : 'Bật âm thanh';
  button('sound').setAttribute('aria-pressed', String(session.settings.sound));
}
function render() {
  const { settings: s, history } = session;
  const last = history.at(-1);
  left = remaining(session).length;
  if (!left) pause();
  if (loto) paintBoard(get('board'), session);
  const label = last ? format(last.number, s.digits) : '—';
  number.textContent = last && last.prize !== s.prize ? '—' : label;
  number.style.setProperty('--length', String(Math.max(label.length, 2)));
  get('prize').textContent = loto ? 'Số vừa gọi' : s.prize;
  get('prize').classList.toggle('long', s.prize.length > 26);
  get('total').textContent = String(history.length);
  get('left').textContent = String(left);
  get('recent').replaceChildren(
    ...history
      .slice(-5)
      .reverse()
      .map((r) => {
        const tag = document.createElement('span');
        tag.textContent = format(r.number, s.digits);
        return tag;
      }),
  );
  notice.textContent = left ? '' : 'Đã hết số.';
  controls();
}
function reveal() {
  if (blocked || rolling || !left || document.querySelector('dialog[open]'))
    return;
  const next = draw(session);
  if (!commit(next)) return;
  clearTimeout(timer);
  rolling = true;
  controls();
  notice.textContent = loto ? 'Đang gọi số…' : 'Đang quay…';
  number.className = 'rolling';
  number.textContent = '•••';
  if (session.settings.sound) roll(session.settings.duration);
  window.setTimeout(() => {
    rolling = false;
    number.className = 'revealed';
    render();
    if (session.settings.sound) announce(session.history.at(-1)!.number, !loto);
    schedule();
  }, session.settings.duration * 1000);
}
button('draw').onclick = reveal;
for (const id of ['settings', 'reset', 'history', 'export']) {
  button(id).addEventListener('click', () => {
    pause();
    controls();
  });
}
button('settings').onclick = () => {
  const s = session.settings;
  get<HTMLFieldSetElement>('pool').disabled = !!session.history.length;
  for (const id of ['min', 'max', 'duration'] as const)
    input(id).value = String(s[id]);
  input('audio').checked = s.sound;
  if (loto) {
    input('automatic').checked = !!s.interval;
    input('interval').disabled = !s.interval;
    input('interval').value = String(s.interval || 5);
  } else {
    input('digits').value = String(s.digits);
    input('award').value = s.prize;
    input('excluded').value = s.excluded.join(', ');
  }
  get('invalid').textContent = '';
  dialog('options').showModal();
};
get<HTMLFormElement>('config').onsubmit = (e) => {
  e.preventDefault();
  try {
    const next = configure(session, {
      ...session.settings,
      min: input('min').valueAsNumber,
      max: input('max').valueAsNumber,
      duration: input('duration').valueAsNumber,
      sound: input('audio').checked,
      interval:
        loto && input('automatic').checked
          ? input('interval').valueAsNumber
          : 0,
      ...(!loto && {
        prize: input('award').value.trim(),
        digits: input('digits').valueAsNumber,
        excluded: parseExclusions(input('excluded').value),
      }),
    });
    if (commit(next)) {
      if (next.settings.sound) unlock();
      render();
    }
    dialog('options').close();
  } catch (error) {
    get('invalid').textContent = (error as Error).message;
  }
};
button('reset').onclick = () => dialog('confirm').showModal();
button('approve').onclick = () => {
  if (commit(fresh(game, session.settings))) {
    if (damaged) {
      damaged = blocked = false;
      get('warning').hidden = button('backup').hidden = true;
    }
    render();
  }
  dialog('confirm').close();
};
stage
  .querySelectorAll<HTMLButtonElement>('[data-close]')
  .forEach((b) => (b.onclick = () => b.closest('dialog')!.close()));
button('history').onclick = () => {
  const table = stage.querySelector('tbody')!;
  const clock = new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'Asia/Dubai',
    dateStyle: 'short',
    timeStyle: 'medium',
  });
  table.replaceChildren(
    ...session.history
      .map((r, i) => {
        const row = document.createElement('tr');
        for (const text of [
          String(i + 1),
          format(r.number, session.settings.digits),
          ...(loto ? [] : [r.prize]),
          clock.format(new Date(r.time)),
        ])
          row.insertCell().textContent = text;
        return row;
      })
      .reverse(),
  );
  dialog('records').showModal();
};
button('export').onclick = () => download(csv(session), 'csv', 'text/csv');
function download(contents: string, extension: string, mime: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(
    new Blob([contents], { type: mime + ';charset=utf-8' }),
  );
  link.download = 'xuan-2027-' + game + '-' + Date.now() + '.' + extension;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

button('sound').onclick = () => {
  const sound = !session.settings.sound;
  if (commit(configure(session, { ...session.settings, sound }))) {
    if (sound) unlock();
    else if ('speechSynthesis' in window) speechSynthesis.cancel();
    controls();
  }
};
button('repeat').onclick = () => {
  const last = session.history.at(-1)!;
  if (session.settings.sound) {
    unlock();
    announce(last.number, false);
  }
  notice.textContent =
    (loto ? 'Số vừa gọi · ' : 'Vé vừa trúng · ') +
    format(last.number, session.settings.digits) +
    ' · ' +
    last.prize;
};
presentation(stage);
