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

test('doorway editorial introduces Sarthi and shows detailed proof', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });

  await page.goto('/better/');
  await expect(page).toHaveTitle('I can do better tech | Sarthi');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('I can do better tech.');
  await expect(page.locator('.builder-signature')).toHaveText('Sarthi');
  await expect(page.locator('body')).not.toContainText('Borkar');
  await expect(page.locator('meta[http-equiv="refresh"]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Enter sarthi.fly' }).first()).toHaveAttribute('href', 'https://sarthi.fly/');

  const figure = page.locator('.engine-figure iframe');
  await expect(figure).toBeVisible();
  await expect(figure).toHaveAttribute('src', '/better/raptor-engine-light.html');
  await expect(page.locator('.service-card')).toHaveCount(4);
  await expect(page.locator('.product-card')).toHaveCount(6);
  await expect(page.locator('.product-card h3')).toHaveText(['FalconOS', 'Fundwise', 'Citadel', 'Noesora', 'Exbridge', 'LastLight']);
  await expect(page.locator('.product-card img').first()).toHaveAttribute('loading', 'lazy');
  await expect(page.locator('.product-card img').first()).toHaveAttribute('decoding', 'async');

  await page.getByRole('button', { name: 'Stay here' }).click();
  await expect(page.locator('[data-redirect-status]')).toContainText('You are staying on icandobetter.tech.');
  expect(errors).toEqual([]);
});

test('doorway carousels move with controls and keyboard', async ({ page }) => {
  await page.goto('/better/');
  await page.getByRole('button', { name: 'Stay here' }).click();

  const products = page.locator('#products-track');
  await expect(products).toBeVisible();
  await page.getByRole('button', { name: 'Next product' }).click();
  await page.waitForFunction(() => document.querySelector('#products-track').scrollLeft > 100);
  await expect(page.locator('[data-progress-for="products-track"]')).not.toHaveText('01 / 06');

  const services = page.locator('#services-track');
  await services.focus();
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction(() => document.querySelector('#services-track').scrollLeft > 100);
});

test('doorway editorial layout remains responsive', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/better/');
    await expect(page.locator('.engine-figure iframe')).toBeVisible();
    await expect(page.locator('#services-track')).toBeVisible();
    await expect(page.locator('#products-track')).toBeVisible();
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
