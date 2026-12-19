import { test, expect } from './browser';
import type { Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const draw = '/tro-choi/quay-so/',
  loto = '/tro-choi/lo-to/';
async function setup(page: Page, route: string, max: string) {
  await page.goto(route);
  await page.locator('#settings').click();
  await page.fill('#max', max);
  await page.fill('#duration', '0.3');
}
async function save(page: Page) {
  await page.getByText('Lưu cài đặt').click();
  await expect(page.locator('#options')).not.toBeVisible();
}
async function next(page: Page) {
  await page.locator('#draw').click();
  await page.waitForSelector('#number.revealed');
}
for (const [route, game] of [
  [draw, 'draw'],
  [loto, 'loto'],
]) {
  test(
    game + ' runs the projected MC page offline with only static assets',
    async ({ page, context, baseURL }) => {
      const unexpected: string[] = [];
      let loaded = false;
      page.on('websocket', (socket) => unexpected.push(socket.url()));
      context.on('request', (request) => {
        const url = new URL(request.url());
        if (url.protocol === 'blob:' || url.protocol === 'data:') return;
        const staticResource = [
          'document',
          'script',
          'stylesheet',
          'image',
          'font',
        ].includes(request.resourceType());
        if (
          loaded ||
          url.origin !== new URL(baseURL!).origin ||
          request.method() !== 'GET' ||
          !staticResource
        ) {
          unexpected.push(request.method() + ' ' + request.url());
        }
      });
      await page.goto(route);
      await expect(page.locator('#draw')).toBeEnabled();
      await expect(page.locator('.instructions')).toContainText('vé giấy');
      await expect(
        page.locator('meta[http-equiv="Content-Security-Policy"]'),
      ).toHaveAttribute('content', /connect-src 'none'/);
      loaded = true;
      await context.setOffline(true);
      await page.locator('#settings').click();
      await page.fill('#duration', '0.3');
      await page.check('#audio');
      await save(page);
      await page.keyboard.press('f');
      await expect
        .poll(() => page.evaluate(() => document.fullscreenElement?.id))
        .toBe('stage');
      await page.locator('#hide').click();
      await page.keyboard.press('Space');
      await expect(page.locator('#total')).toHaveText('1');
      const number = await page.locator('#number').innerText();
      await page.keyboard.press('r');
      await expect(page.locator('#notice')).toContainText(number);
      await page.locator('#hide').click();
      if (game === 'loto') {
        await page.locator('#kinh').click();
        await expect(page.locator('#celebrate')).toContainText(
          'kiểm tra vé giấy',
        );
        await page.locator('#celebrate [data-close]').click();
        await expect(page.locator('#board .latest')).toHaveText(number);
      }
      await expect(page.locator('#number')).toHaveText(number);
      await expect(page.locator('#total')).toHaveText('1');
      await page.keyboard.press('f');
      await expect(page.locator('#stage')).not.toHaveClass(/present/);
      expect(unexpected).toEqual([]);
    },
  );
  test(
    game + ' survives rapid input, refresh and exhaustion offline',
    async ({ page, context }) => {
      test.setTimeout(180000);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.clock.install();
      const count = game === 'draw' ? 100 : 90;
      await setup(page, route, String(count));
      await save(page);
      await page.evaluate(() => {
        const button = document.getElementById('draw')!;
        for (let i = 0; i < 10; i++) button.click();
      });
      const key = 'xqh2027.v1.' + game;
      const results = () =>
        page.evaluate(
          (k) =>
            JSON.parse(localStorage.getItem(k)!).history as {
              number: number;
            }[],
          key,
        );
      const saved = await results();
      expect(saved).toHaveLength(1);
      await page.reload();
      await expect(page.locator('#total')).toHaveText('1');
      expect(Number(await page.locator('#number').textContent())).toBe(
        saved[0].number,
      );
      await context.setOffline(true);
      await page.clock.pauseAt(new Date(Date.now() + 60000));
      const numbers = [saved[0].number];
      for (let i = 1; i < count; i++) {
        await page.locator('#draw').click();
        await page.clock.fastForward(301);
        numbers.push(Number(await page.locator('#number').textContent()));
      }
      expect((await results()).map((r) => r.number)).toEqual(numbers);
      expect(new Set(numbers)).toEqual(
        new Set(Array.from({ length: count }, (_, i) => i + 1)),
      );
      await expect(page.locator('#draw')).toBeDisabled();
      await expect(page.locator('#left')).toHaveText('0');
      if (game === 'loto') {
        await expect(page.locator('#board .called')).toHaveCount(89);
        await expect(page.locator('#board .latest')).toHaveText(
          String(numbers.at(-1)),
        );
      }
      const download = page.waitForEvent('download');
      await page.locator('#export').click();
      const text = await readFile(await (await download).path(), 'utf8');
      expect(text.split('\r\n')).toHaveLength(count + 1);
      await page.locator('#reset').click();
      await page.keyboard.press('Space');
      await page.keyboard.press('Escape');
      await expect(page.locator('#total')).toHaveText(String(count));
      await page.locator('#reset').click();
      await page.locator('#approve').click();
      await expect(page.locator('#total')).toHaveText('0');
      await expect(page.locator('#draw')).toBeEnabled();
    },
  );
  test(game + ' fullscreen, keys, sound and fallback', async ({ page }) => {
    await setup(page, route, '3');
    if (game === 'draw') {
      await page.fill('#excluded', '2');
      await page.fill('#award', '');
      await page.locator('#award').pressSequentially('F M R P');
      await expect(page.locator('#stage')).not.toHaveClass(/present/);
    }
    await save(page);
    await page.keyboard.press('f');
    await expect
      .poll(() => page.evaluate(() => !!document.fullscreenElement))
      .toBe(true);
    await page.keyboard.press('m');
    await expect(page.locator('#sound')).toHaveText('Tắt âm thanh');
    await page.keyboard.down('Space');
    await expect(page.locator('#number')).toHaveClass('revealed');
    await page.keyboard.down('Space');
    await page.keyboard.up('Space');
    await page.keyboard.press('r');
    await expect(page.locator('#notice')).toContainText(
      game === 'draw' ? 'Vé vừa trúng' : 'Số vừa gọi',
    );
    await expect(page.locator('#total')).toHaveText('1');
    await page.locator('#hide').click();
    await expect(page.locator('#controls')).toBeHidden();
    await page.locator('#hide').click();
    await page.keyboard.press('f');
    await expect(page.locator('#stage')).not.toHaveClass(/present/);
    await page.evaluate(() =>
      Object.defineProperty(document, 'fullscreenEnabled', { value: false }),
    );
    await page.locator('#fullscreen').click();
    await expect(page.locator('#stage')).toHaveClass(/present/);
    await page.keyboard.press('Escape');
    await expect(page.locator('#stage')).not.toHaveClass(/present/);
    await page.locator('#settings').click();
    await expect(page.locator('#max')).toBeDisabled();
    await page.keyboard.press('Escape');
    await page.locator('#history').click();
    await expect(page.locator('#records tbody tr')).toHaveCount(1);
  });
}
test('Loto requires explicit resume and KINH stops the timer', async ({
  page,
}) => {
  await setup(page, loto, '90');
  await page.check('#automatic');
  await page.fill('#interval', '2');
  await save(page);
  await expect(page.locator('#pause')).toHaveText('Tiếp tục');
  await page.keyboard.press('p');
  await expect(page.locator('#total')).toHaveText('1');
  await page.keyboard.press('p');
  await expect(page.locator('#pause')).toHaveText('Tiếp tục');
  await page.keyboard.press('p');
  await page.locator('#kinh').click();
  await expect(page.locator('#winner')).toBeVisible();
  await page.keyboard.press('Space');
  await page.waitForTimeout(2450);
  await expect(page.locator('#total')).toHaveText('1');
  await page.keyboard.press('Escape');
  await expect(page.locator('#pause')).toHaveText('Tiếp tục');
});
test('single writer and damaged storage safeguards', async ({
  page,
  context,
}) => {
  await page.goto(draw);
  await expect(page.locator('#draw')).toBeEnabled();
  const second = await context.newPage();
  await second.goto(draw);
  await expect(second.locator('#warning')).toContainText('thẻ khác');
  await expect(second.locator('#draw')).toBeDisabled();
  await page.close();
  await second.evaluate(() =>
    localStorage.setItem('xqh2027.v1.draw', 'broken'),
  );
  await second.reload();
  await expect(second.locator('#warning')).toContainText('không hợp lệ');
  await expect(second.locator('#draw')).toBeDisabled();
  expect(
    await second.evaluate(() => localStorage.getItem('xqh2027.v1.draw')),
  ).toBe('broken');
  const download = second.waitForEvent('download');
  await second.locator('#backup').click();
  expect(await readFile(await (await download).path(), 'utf8')).toBe('broken');
  await second.locator('#reset').click();
  await second.locator('#approve').click();
  await expect(second.locator('#draw')).toBeEnabled();
});
test('storage failure stops play before revealing another number', async ({
  page,
}) => {
  await setup(page, draw, '2');
  await save(page);
  await next(page);
  const first = await page.locator('#number').textContent();
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('QuotaExceededError');
    };
  });
  await page.locator('#draw').click();
  await expect(page.locator('#warning')).toBeVisible();
  await expect(page.locator('#draw')).toBeDisabled();
  await expect(page.locator('#number')).toHaveText(first!);
  await expect(page.locator('#export')).toBeEnabled();
  await page.reload();
  await expect(page.locator('#total')).toHaveText('1');
});
test('range validation, padding and prize history at the 10000 limit', async ({
  page,
}) => {
  await setup(page, draw, '10001');
  await page.getByText('Lưu cài đặt').click();
  await expect(page.locator('#invalid')).toContainText('10.000');
  await page.fill('#excluded', '0007');
  await page.fill('#digits', '6');
  await page.fill('#award', 'Giải ba');
  await save(page);
  await expect(page.locator('#left')).toHaveText('10000');
  await next(page);
  await expect(page.locator('#number')).toHaveText(/^\d{6}$/);
  await page.locator('#settings').click();
  await page.fill('#award', 'Giải nhì');
  await save(page);
  await next(page);
  await page.locator('#history').click();
  await expect(page.locator('tbody tr').first()).toContainText('Giải nhì');
  await expect(page.locator('tbody tr').last()).toContainText('Giải ba');
});
