import type { Session } from './session';

export function paintBoard(board: HTMLElement, { settings, history }: Session) {
  const latest = history.at(-1)?.number;
  const called = new Set(history.map((r) => r.number));
  const cells = [];
  for (let n = settings.min; n <= settings.max; n++) {
    const cell = document.createElement('span');
    cell.textContent = String(n);
    cell.className = n === latest ? 'latest' : called.has(n) ? 'called' : '';
    cell.setAttribute(
      'aria-label',
      n + (n === latest ? ' vừa gọi' : called.has(n) ? ' đã gọi' : ' chưa gọi'),
    );
    cells.push(cell);
  }
  board.replaceChildren(...cells);
  board.style.setProperty(
    '--rows',
    String(Math.max(9, Math.ceil(cells.length / 10))),
  );
}
