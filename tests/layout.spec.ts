import { test, expect } from './browser';
import { writeFileSync } from 'node:fs';
import { games } from '../src/data/games';

const sizes = [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [3840, 2160],
];
const evidence = 'docs/testing/evidence/';
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});
test('home responsive geometry and scroll reset', async ({ page }) => {
  test.setTimeout(90000);
  await page.clock.setFixedTime(new Date('2026-12-19T11:00:00Z'));
  await page.goto('/');
  await expect(page.locator('.count strong').first()).not.toHaveText('–');
  const rows = [];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    const metrics = await page.evaluate(() => {
      const rect = (q: string) =>
        document.querySelector(q)!.getBoundingClientRect();
      const [a, b] = Array.from(document.querySelectorAll('.actions a'), (el) =>
        el.getBoundingClientRect(),
      );
      const nav = rect('.mobile-nav');
      const org = rect('.organizers');
      return {
        width: innerWidth,
        height: innerHeight,
        documentHeight: document.body.scrollHeight,
        overflow: document.documentElement.scrollWidth - innerWidth,
        gap: (nav.height ? nav.top : innerHeight) - a.bottom,
        equal: a.width === b.width && a.height === b.height && a.top === b.top,
        actionHeight: a.height,
        organizers:
          org.top >= rect('header').bottom &&
          org.bottom <= rect('h1').top &&
          org.left >= 0 &&
          org.right <= innerWidth,
        units: new Set(
          Array.from(
            document.querySelectorAll('.count div'),
            (n) => n.getBoundingClientRect().top,
          ),
        ).size,
        motion: getComputedStyle(document.querySelector('.silk')!)
          .animationName,
      };
    });
    rows.push(metrics);
    expect.soft(metrics.overflow).toBe(0);
    expect.soft(metrics.equal).toBe(true);
    expect.soft(metrics.units).toBe(1);
    expect.soft(metrics.organizers).toBe(true);
    expect.soft(metrics.actionHeight).toBeGreaterThanOrEqual(44);
    expect.soft(metrics.gap).toBeGreaterThanOrEqual(width <= 720 ? 32 : 48);
    expect.soft(metrics.motion).toBe('none');
    await page.screenshot({
      path: evidence + 'home-' + width + '.jpg',
      quality: 90,
      fullPage: true,
    });
    if (width === 320) {
      await page.evaluate(() => scrollTo(0, 999));
      await page.locator('.mobile-nav a').first().click();
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    }
  }
  writeFileSync(evidence + 'home.json', JSON.stringify(rows, null, 2));
});
for (const slug of ['lo-to', 'quay-so']) {
  test(slug + ' stage projection geometry', async ({ page }) => {
    test.setTimeout(110000);
    await page.goto('/tro-choi/' + slug + '/');
    await page.locator('#settings').click();
    await page.fill('#duration', '0.3');
    await page.getByText('Lưu cài đặt').click();
    for (let i = 1; i <= 5; i++) {
      await page.keyboard.press('Space');
      await expect(page.locator('#total')).toHaveText(String(i));
    }
    const rows = [];
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      await page.keyboard.press('f');
      await expect
        .poll(() => page.evaluate(() => !!document.fullscreenElement))
        .toBe(true);
      await expect(page.locator('header')).toBeHidden();
      const metrics = await page.evaluate(() => {
        const stage = document.getElementById('stage')!;
        const number = document.getElementById('number')!;
        const board = document.getElementById('board');
        return {
          width: innerWidth,
          height: innerHeight,
          extraWidth: stage.scrollWidth - stage.clientWidth,
          extraHeight: stage.scrollHeight - stage.clientHeight,
          numberPx: parseFloat(getComputedStyle(number).fontSize),
          numberOverflow: number.scrollWidth - number.clientWidth,
          boardPx: board ? parseFloat(getComputedStyle(board).fontSize) : null,
        };
      });
      rows.push(metrics);
      expect.soft(metrics.extraWidth).toBe(0);
      expect.soft(metrics.numberOverflow).toBe(0);
      expect.soft(metrics.extraHeight).toBe(0);
      if (width >= 1280) {
        expect.soft(metrics.numberPx).toBeGreaterThanOrEqual(height * 0.3);
      }
      if ([320, 390, 1280, 1920, 3840].includes(width))
        await page.screenshot({
          path: evidence + slug + '-' + width + '.jpg',
          quality: 90,
        });
      if (width === 1920) {
        await page.locator('#hide').click();
        await page.screenshot({
          path: evidence + slug + '-audience.jpg',
          quality: 90,
        });
        await page.locator('#hide').click();
      }
      await page.keyboard.press('f');
      await expect
        .poll(() => page.evaluate(() => !!document.fullscreenElement))
        .toBe(false);
    }
    writeFileSync(evidence + slug + '.json', JSON.stringify(rows, null, 2));
  });
}
test('all public routes and game controls fit at all widths', async ({
  page,
}) => {
  test.setTimeout(200000);
  const paths = [
    '/lang-tet/',
    '/tro-choi/',
    '/thong-tin/',
    '/tham-du/',
    '/ky-niem/',
    ...games.map((g) => '/tro-choi/' + g.slug + '/'),
  ];
  for (const path of paths) {
    const response = await page.goto(path);
    expect(response?.ok()).toBeTruthy();
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      const issues = await page.evaluate(() => {
        const problems = [];
        const site = document.querySelector<HTMLElement>('.site')!;
        const nav = document
          .querySelector('.mobile-nav')!
          .getBoundingClientRect();
        if (nav.height && site.getBoundingClientRect().bottom > nav.top + 0.5)
          problems.push('nav overlap');
        if (
          site.scrollWidth > innerWidth ||
          document.documentElement.scrollWidth > innerWidth
        )
          problems.push('overflow');
        for (const button of document.querySelectorAll(
          'button,.btn,nav a,summary',
        )) {
          const r = button.getBoundingClientRect();
          if (
            r.width &&
            (r.height < 44 ||
              r.width < 44 ||
              r.left < -0.5 ||
              r.right > innerWidth + 0.5)
          )
            problems.push(button.textContent);
        }
        const actions = Array.from(
          document.querySelectorAll('.tile a.btn'),
          (a) => a.getBoundingClientRect(),
        );
        for (let i = 1; i < actions.length; i += 2) {
          if (
            Math.abs(actions[i].bottom - actions[i - 1].bottom) > 1 ||
            Math.abs(actions[i].width - actions[i - 1].width) > 1
          )
            problems.push('unequal row');
        }
        return problems;
      });
      expect.soft(issues, path + ' ' + width).toEqual([]);
      if (
        ['/lang-tet/', '/tro-choi/', '/thong-tin/', '/tham-du/'].includes(
          path,
        ) &&
        [390, 1440].includes(width)
      ) {
        await page.screenshot({
          path: evidence + path.split('/')[1] + '-' + width + '.jpg',
          quality: 88,
        });
      }
    }
  }
});
