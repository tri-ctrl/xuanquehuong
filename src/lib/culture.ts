import { questions, wishes, ingredients, letters } from '../data/games';
const activity = document.getElementById('activity')!;
const feedback = document.getElementById('feedback')!;
const restart = document.getElementById('restart')!;
const say = (message: string) => (feedback.textContent = message);
let timer: number | undefined;
function add<K extends keyof HTMLElementTagNameMap>(tag: K, text = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  activity.append(node);
  return node;
}
function action(label: string, play: (b: HTMLButtonElement) => void) {
  const button = add('button', label);
  button.onclick = () => play(button);
  return button;
}
function shuffle<T>(items: T[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
function quiz(i = 0, score = 0) {
  activity.replaceChildren();
  say('');
  if (i === questions.length) {
    add('h2', 'Kết quả ' + score + '/' + i);
    say(score === i ? '🔔 Bạn đã rung chuông vàng!' : 'Cùng thử lại nhé!');
    restart.focus();
    return;
  }
  const [question, answers, correct] = questions[i];
  add('span', 'Câu ' + (i + 1) + '/' + questions.length);
  add('h2', question);
  const choices = answers.map((answer, index) =>
    action(answer, () => {
      choices.forEach((node) => (node.disabled = true));
      const right = index === correct;
      say(right ? 'Chính xác!' : 'Đáp án đúng là ' + answers[correct] + '.');
      action('Tiếp tục', () => quiz(i + 1, score + Number(right))).focus();
    }),
  );
  if (i) choices[0].focus();
}
function luck() {
  activity.className = 'cards';
  const envelopes = shuffle([...wishes]).map((wish, i) => {
    const b = action('🧧', (node) => {
      envelopes.forEach((item) => (item.disabled = true));
      node.textContent = '🌸';
      say(wish + '!');
    });
    b.setAttribute('aria-label', 'Bao lì xì ' + (i + 1));
    return b;
  });
}
function cake() {
  let step = 0;
  const sequence = add('strong', '0/5');
  shuffle([...ingredients]).forEach((label) =>
    action(label, (b) => {
      if (label !== ingredients[step]) {
        say('Thử lại nhé!');
        return;
      }
      b.disabled = true;
      sequence.textContent = ingredients.slice(0, ++step).join(' → ');
      say(
        step === ingredients.length
          ? 'Hoàn thành bánh chưng!'
          : 'Đúng rồi! ' + step + '/5',
      );
    }),
  );
}
function memory() {
  activity.className = 'cards';
  const icons = ['🏮', '🧧', '🌸', '🐐'];
  let first: HTMLButtonElement | undefined;
  let pairs = 0,
    turns = 0,
    locked = false;
  const deck = shuffle([...icons, ...icons]);
  const cards = deck.map((icon, i) => {
    const b = action('?', (node) => {
      if (locked || node === first) return;
      node.textContent = icon;
      node.setAttribute('aria-label', 'Thẻ ' + (i + 1) + ' ' + icon);
      if (!first) {
        first = node;
        return;
      }
      const other = first;
      first = undefined;
      turns++;
      if (other.textContent === icon) {
        pairs++;
        node.disabled = other.disabled = true;
      } else {
        locked = true;
        timer = window.setTimeout(() => {
          for (const item of [other, node]) {
            item.textContent = '?';
            item.setAttribute('aria-label', 'Thẻ ' + (cards.indexOf(item) + 1));
          }
          locked = false;
        }, 700);
      }
      say(
        (pairs === 4 ? 'Hoàn thành!' : pairs + '/4 cặp') +
          ' · ' +
          turns +
          ' lượt',
      );
    });
    b.setAttribute('aria-label', 'Thẻ ' + (i + 1));
    return b;
  });
}
function letter() {
  const paper = add('div', '✿');
  paper.className = 'scroll';
  for (const [meaning, word, blessing] of letters)
    action(meaning, () => {
      paper.textContent = word;
      say(word + ' · ' + blessing);
    });
}
function dance() {
  const poles = add('div', 'Sẵn sàng');
  poles.className = 'poles';
  let beat = 0,
    score = 0,
    tapped = false,
    playing = false;
  const jump = action('Bắt đầu', (button) => {
    if (!playing) {
      playing = true;
      button.textContent = 'Nhảy';
      advance();
      return;
    }
    if (tapped) return;
    tapped = true;
    if (beat % 2) {
      score++;
      say('Đúng nhịp! ' + score + '/8');
    } else say('Sạp đang khép!');
  });
  function advance() {
    if (++beat > 16) {
      jump.disabled = true;
      poles.textContent = 'Kết thúc';
      say('Kết quả ' + score + '/8');
      return;
    }
    tapped = false;
    poles.classList.toggle('open', beat % 2 === 1);
    poles.textContent = beat % 2 ? 'Mở · Nhảy!' : 'Khép · Đợi';
    timer = window.setTimeout(advance, 850);
  }
}
function photo() {
  const file = add('input');
  file.type = 'file';
  file.accept = 'image/jpeg,image/png,image/webp';
  file.setAttribute('aria-label', 'Chọn ảnh');
  const canvas = add('canvas');
  canvas.width = canvas.height = 1080;
  canvas.setAttribute('aria-label', 'Ảnh trong khung Tết');
  const ctx = canvas.getContext('2d')!;
  const colors = ['#82151C', '#315A43'];
  let color = 0;
  let picture: ImageBitmap | undefined;
  const change = action('Đổi màu khung', () => {
    color = 1 - color;
    paint();
  });
  const save = action('Lưu ảnh PNG', () => {
    const link = document.createElement('a');
    link.download = 'xuan-2027.png';
    link.href = canvas.toDataURL();
    link.click();
  });
  change.className = 'outline';
  save.disabled = true;
  function paint() {
    ctx.fillStyle = colors[color];
    ctx.fillRect(0, 0, 1080, 1080);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#e9c778';
    ctx.strokeRect(28, 28, 1024, 1024);
    ctx.fillStyle = '#fff5df';
    ctx.fillRect(56, 56, 968, 820);
    if (picture) {
      const { width, height } = picture;
      const k = Math.min(width / 968, height / 820);
      ctx.drawImage(
        picture,
        (width - 968 * k) / 2,
        (height - 820 * k) / 2,
        968 * k,
        820 * k,
        56,
        56,
        968,
        820,
      );
    }
    ctx.fillStyle = '#ffe5ad';
    ctx.textAlign = 'center';
    ctx.font = 'bold 72px Georgia,serif';
    ctx.fillText('✿  Xuân Quê Hương 2027  ✿', 540, 960);
    ctx.font = 'italic 38px Georgia,serif';
    ctx.fillText('Tết Việt trên đất UAE', 540, 1018);
  }
  file.onchange = async () => {
    const chosen = file.files?.[0];
    if (!chosen) return;
    save.disabled = true;
    try {
      const bitmap = await createImageBitmap(chosen);
      if (!file.isConnected || file.files?.[0] !== chosen) {
        bitmap.close();
        return;
      }
      picture?.close();
      picture = bitmap;
      paint();
      save.disabled = false;
      say('Ảnh đã sẵn sàng.');
    } catch {
      if (file.isConnected && file.files?.[0] === chosen)
        say('Không đọc được ảnh. Hãy chọn tệp JPG, PNG hoặc WebP.');
    }
  };
  paint();
}
const games: Record<string, () => void> = {
  quiz,
  luck,
  cake,
  memory,
  letter,
  dance,
  photo,
};
function start() {
  clearTimeout(timer);
  activity.className = '';
  activity.replaceChildren();
  say('');
  games[activity.closest<HTMLElement>('[data-game]')!.dataset.game!]();
}
restart.onclick = () => {
  start();
  activity.querySelector<HTMLElement>('input,button')?.focus();
};
start();
