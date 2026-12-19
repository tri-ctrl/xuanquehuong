import { test, expect } from './browser';
import { readFileSync } from 'node:fs';
import { games, ingredients } from '../src/data/games';
import { navigation } from '../src/data/site';
import { opening, closing } from '../src/lib/countdown';

const registrationUrls = readFileSync(
  'reference/v5.5/index.html',
  'utf8',
).match(/https:\/\/docs.google.com\/forms\/[^"]+/g)!;

test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });
test('mobile navigation, legacy routes and history', async ({ page }) => {
  await page.goto('/#village');
  await expect(page).toHaveURL(/lang-tet\/$/);
  for (const item of navigation) {
    await page.locator('.mobile-nav').getByText(item.label).tap();
    await expect(page.locator('.mobile-nav [aria-current]')).toHaveAttribute(
      'href',
      item.path,
    );
  }
  await page.goBack();
  await expect(page).toHaveURL(/thong-tin\/$/);
  await page.goForward();
  await page.reload();
  await expect(page).toHaveURL(/tham-du\/$/);
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const item of navigation) {
    await page.locator('.links').getByText(item.label).click();
    await expect(page.locator('.links [aria-current]')).toHaveAttribute(
      'href',
      item.path,
    );
  }
  await page.locator('footer a').click();
  await expect(page.locator('h1')).toHaveText('Góc cộng đồng');
});
test('live and completed phases', async ({ page }) => {
  await page.clock.setFixedTime(opening);
  await page.goto('/');
  await expect(page.locator('#status')).toContainText('đang diễn ra');
  await page.clock.setFixedTime(closing);
  await expect(page.locator('#status')).toContainText('Cảm ơn');
  await expect(page.locator('#count')).toBeHidden();
});
test('village touch and keyboard, nine destinations', async ({ page }) => {
  await page.goto('/lang-tet/');
  const spots = page.locator('.spot');
  for (let i = 0; i < 9; i++) {
    if (i % 2) await spots.nth(i).tap();
    else await spots.nth(i).press('Enter');
    await expect(page.locator('details[open]')).toHaveId('place-' + i);
    await expect(spots.nth(i)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('details[open] a')).toBeVisible();
  }
  await page.locator('details[open] a').tap();
  await expect(page).toHaveURL(/thong-tin\/#program$/);
});
test('poster controls, downloads and original registration destinations', async ({
  page,
}) => {
  await page.goto('/tham-du/');
  expect(
    await page
      .locator('a[href^="https://docs.google"]')
      .evaluateAll((links) => links.map((l) => l.getAttribute('href'))),
  ).toEqual(registrationUrls);
  expect(registrationUrls).toHaveLength(2);
  for (const id of ['event', 'program', 'contest']) {
    if (id === 'program') await page.goto('/thong-tin/');
    const viewer = page
      .locator('figure')
      .filter({ has: page.locator('img[src="/assets/' + id + '.webp"]') });
    await viewer.locator('figcaption button').tap();
    await viewer.getByLabel('Phóng to').tap();
    await expect(viewer.locator('dialog span')).toHaveText('150%');
    await expect
      .poll(() =>
        viewer
          .locator('dialog img')
          .evaluate((img: HTMLImageElement) => img.naturalWidth),
      )
      .toBeGreaterThan(1000);
    await viewer.getByLabel('Thu nhỏ').tap();
    await page.keyboard.press('Escape');
    const file = page.waitForEvent('download');
    await viewer.locator('a').click();
    expect(
      readFileSync(await (await file).path()).equals(
        readFileSync('assets/' + id + '.webp'),
      ),
    ).toBe(true);
  }
  await expect(page.locator('dl dt')).toHaveCount(11);
});
test('all game links and restartable quiz, wish, cake and calligraphy', async ({
  page,
}) => {
  await page.goto('/tro-choi/');
  expect(
    await page
      .locator('.tile a')
      .evaluateAll((links) => links.map((l) => l.getAttribute('href'))),
  ).toEqual(games.map((g) => '/tro-choi/' + g.slug + '/'));
  await page.locator('.tile a').first().tap();
  const tap = async (name: string) =>
    page.getByRole('button', { name, exact: true }).tap();
  for (const correct of ['Dê', 'Vuông', 'Đào', 'May mắn']) {
    await tap(correct);
    await page.getByText('Tiếp tục').press('Enter');
  }
  await expect(page.locator('#feedback')).toContainText('rung chuông');
  await tap('Chơi lại');
  await expect(page.locator('#activity')).toContainText('Câu 1');
  await page.goto('/tro-choi/hai-loc/');
  await page.locator('.cards button').nth(1).tap();
  await expect(page.locator('#feedback')).not.toBeEmpty();
  await tap('Chơi lại');
  await expect(page.locator('.cards button:enabled')).toHaveCount(8);
  await page.goto('/tro-choi/goi-banh-chung/');
  await tap('Thịt');
  await expect(page.locator('#feedback')).toContainText('Thử lại');
  for (const name of ingredients) await tap(name);
  await expect(page.locator('#feedback')).toContainText('Hoàn thành');
  await tap('Chơi lại');
  await expect(page.locator('#activity button:enabled')).toHaveCount(5);
  await page.goto('/tro-choi/xin-chu/');
  await tap('Bình yên');
  await expect(page.locator('.scroll')).toHaveText('An');
  await tap('Chơi lại');
  await expect(page.locator('.scroll')).toHaveText('✿');
});
test('memory finds every pair and restarts', async ({ page }) => {
  const cards = page.locator('.cards button');
  await page.goto('/tro-choi/tri-nho/');
  const pairs = new Map<string, number[]>();
  for (let i = 0; i < 8; i++) {
    const card = cards.nth(i);
    await card.tap();
    const face = await card.innerText();
    pairs.set(face, [...(pairs.get(face) ?? []), i]);
    if (i % 2 && !(await card.isDisabled())) await expect(card).toHaveText('?');
  }
  for (const [a, b] of pairs.values()) {
    if (await cards.nth(a).isDisabled()) continue;
    await cards.nth(a).press('Enter');
    await cards.nth(b).press('Enter');
  }
  await expect(page.locator('#feedback')).toContainText('Hoàn thành');
  await page.locator('#restart').tap();
  await expect(page.locator('.cards button:enabled')).toHaveCount(8);
});
test('bamboo step timing and replay', async ({ page }) => {
  await page.clock.install();
  await page.goto('/tro-choi/nhay-sap/');
  await page.clock.pauseAt(new Date(Date.now() + 2000));
  await page.locator('#activity button').press('Enter');
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press('Space');
    await page.clock.fastForward(850);
    await expect(page.locator('.poles')).toContainText('Khép');
    await page.clock.fastForward(850);
  }
  await expect(page.locator('#feedback')).toContainText('8/8');
  await page.locator('#restart').press('Enter');
  await expect(page.locator('#activity button')).toHaveText('Bắt đầu');
});
test('photo frame from a local fixture, color and PNG export', async ({
  page,
}) => {
  await page.goto('/tro-choi/goc-anh/');
  await page.locator('input').setInputFiles('assets/program.webp');
  const pixel = () =>
    page
      .locator('canvas')
      .evaluate(
        (c: HTMLCanvasElement) =>
          c.getContext('2d')!.getImageData(1, 1, 1, 1).data[0],
      );
  await expect(page.getByText('Lưu ảnh PNG')).toBeEnabled();
  const before = await pixel();
  await page.getByText('Đổi màu khung').tap();
  expect(await pixel()).not.toBe(before);
  const file = page.waitForEvent('download');
  await page.getByText('Lưu ảnh PNG').tap();
  expect(
    readFileSync(await (await file).path())
      .subarray(1, 4)
      .toString(),
  ).toBe('PNG');
  await page.locator('#restart').tap();
  await expect(page.getByText('Lưu ảnh PNG')).toBeDisabled();
});
test('registration actions navigate only to supplied external URLs', async ({
  page,
}) => {
  await page.route('https://docs.google.com/**', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<title>Google Forms</title>',
    }),
  );
  for (const url of registrationUrls) {
    await page.goto('/tham-du/');
    await page.locator('a[href="' + url + '"]').tap();
    await expect(page).toHaveURL(url);
  }
});
test('stage touch controls work on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const slug of ['quay-so', 'lo-to']) {
    await page.goto('/tro-choi/' + slug + '/');
    await page.locator('#settings').tap();
    await page.fill('#duration', '0.3');
    await page.getByText('Lưu cài đặt').tap();
    await page.locator('#draw').tap();
    await expect(page.locator('#total')).toHaveText('1');
  }
});
