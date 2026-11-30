import { test, expect } from '@playwright/test';

async function openApp(page) {
  await page.goto('/');
}

test('portfolio renders builder proof and contact without browser errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });

  await openApp(page);
  await expect(page).toHaveTitle('Sarthiii | AI & Product Engineer');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AI products, agent payments, and tools built to ship.');
  await expect(page.locator('.hero-lede')).toContainText('I am Sarthi.');
  await expect(page.locator('.build-proof')).toContainText('CURRENT BUILD');
  await expect(page.locator('.build-proof')).toContainText('5x founder');
  await expect(page.locator('.service-row')).toHaveCount(4);
  await expect(page.locator('.project-card')).toHaveCount(6);
  await expect(page.locator('.project-card h3')).toHaveText(['FalconOS', 'Fundwise', 'Citadel', 'Noesora', 'Exbridge', 'LastLight']);
  await expect(page.locator('.project-card img').first()).toHaveAttribute('loading', 'lazy');
  await expect(page.locator('.project-card img').first()).toHaveAttribute('decoding', 'async');
  await expect(page.locator('.timeline-current')).toContainText('RouterLabs');
  await expect(page.locator('.timeline-current')).toContainText('5x founder');
  await expect(page.locator('.timeline-current')).not.toContainText('Ironvale');
  await expect(page.locator('body')).not.toContainText('Sarthi Borkar');
  await expect(page.locator('.contact-panel .button')).toHaveAttribute('href', 'https://cal.com/sarthi');
  expect(errors).toEqual([]);
});

test('portfolio remains usable by keyboard and compact viewports', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await openApp(page);
    await expect(page.locator('.site-nav')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
  }

  await page.locator('.skip-link').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('doorway game introduces Sarthi and cancels redirect on interaction', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });

  await page.goto('/better/');
  await expect(page).toHaveTitle('You want to do things better? | Sarthi');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('You want to do things better?');
  await expect(page.locator('meta[http-equiv="refresh"]')).toHaveCount(0);

  const portrait = page.getByRole('img', { name: 'Illustrated portrait of Sarthi' });
  await expect(portrait).toBeVisible();
  await expect(portrait).toHaveJSProperty('naturalWidth', 512);
  await expect(page.locator('.profile-card')).toContainText('Sarthi');
  await expect(page.locator('.profile-card')).toContainText('5x founder');
  await expect(page.locator('.profile-card')).not.toContainText('Borkar');
  await expect(page.getByRole('link', { name: 'Enter sarthi.fly' })).toHaveAttribute('href', 'https://sarthi.fly/');

  await page.getByRole('button', { name: 'Start game' }).click();
  await expect(page.locator('[data-start-overlay]')).toBeHidden();
  await expect(page.locator('[data-dialogue]')).toContainText('Welcome to the build world');
  await expect(page.locator('[data-redirect-status]')).toContainText('Redirect paused');

  await page.keyboard.press('Space');
  await expect(page.locator('[data-dialogue]')).toBeHidden();
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  const beforeMove = await page.locator('#game-canvas').evaluate(canvas => canvas.toDataURL());
  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(150);
  await page.keyboard.up('ArrowRight');
  const afterMove = await page.locator('#game-canvas').evaluate(canvas => canvas.toDataURL());
  expect(afterMove).not.toBe(beforeMove);

  await page.keyboard.press('Space');
  await expect(page.locator('[data-dialogue]')).toContainText('Nothing here');
  expect(errors).toEqual([]);
});

test('doorway game layout remains responsive', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/better/');
    await expect(page.locator('#game-canvas')).toBeVisible();
    await expect(page.locator('.touch-controls')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `doorway horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
  }
});

test('doorway redirects to sarthi.fly after ten seconds without interaction', async ({ page }) => {
  await page.route('https://sarthi.fly/**', route => route.fulfill({
    status: 200,
    contentType: 'text/html',
    body: '<html><title>redirect target</title></html>',
  }));

  await page.goto('/better/');
  await page.waitForURL('https://sarthi.fly/', { timeout: 12500 });
});
