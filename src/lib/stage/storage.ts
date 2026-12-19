import { keyFor, persist, restore, type Session, type Game } from './session';

export function openSession(
  game: Game,
  ready: (session: Session) => void,
  block: (reason: string, damaged?: string) => void,
) {
  const key = keyFor(game);
  let raw: string | null;
  let active = false;
  let release: (() => void) | undefined;
  const fail = () => {
    active = false;
    block(
      'Không thể lưu an toàn. Đã dừng trò chơi. Hãy xuất kết quả nếu có, kiểm tra bộ nhớ và tải lại trang.',
    );
  };
  function acquire() {
    if (!navigator.locks) {
      block(
        'Cần trình duyệt hỗ trợ khóa thẻ. Mở bằng Chrome qua HTTPS hoặc localhost.',
      );
      return;
    }
    navigator.locks
      .request(key, { ifAvailable: true }, async (lock) => {
        if (!lock) {
          block(
            'Trò chơi đang mở ở thẻ khác. Hãy đóng thẻ đó rồi tải lại trang này.',
          );
          return;
        }
        try {
          raw = localStorage.getItem(key);
        } catch {
          fail();
          return;
        }
        active = true;
        let restored: Session | undefined;
        try {
          restored = restore(game, raw);
        } catch {
          block(
            'Dữ liệu lưu không hợp lệ. Đã giữ nguyên dữ liệu và khóa trò chơi. Hãy tải bản sao trước khi xác nhận bắt đầu lại.',
            raw ?? '',
          );
        }
        if (restored) ready(restored);
        await new Promise<void>((resolve) => {
          release = resolve;
        });
      })
      .catch(fail);
  }
  window.addEventListener('storage', (event) => {
    if (active && (event.key === key || event.key === null)) fail();
  });
  window.addEventListener('pagehide', () => {
    active = false;
    release?.();
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) location.reload();
  });
  acquire();
  return (next: Session) => {
    if (!active) return false;
    try {
      raw = persist(localStorage, raw, next);
      return true;
    } catch {
      fail();
      return false;
    }
  };
}
