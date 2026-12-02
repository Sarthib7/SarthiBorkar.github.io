import { test, expect } from '@playwright/test';

async function openApp(page) {
  await page.goto('/');
}

async function mechanismTransform(figure) {
  return figure.evaluate(node => node.contentDocument?.querySelector('.moving')?.getAttribute('transform') ?? '');
}

async function moveAcrossFigure(page, figure, fraction, settle = 650) {
  const box = await figure.boundingBox();
  await page.mouse.move(box.x + box.width * fraction, box.y + box.height * 0.5);
  await page.waitForTimeout(settle);
  return mechanismTransform(figure);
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
  await expect(page.locator('.project-card object').first()).toHaveAttribute('loading', 'lazy');
  await expect(page.locator('.project-card object').first()).toHaveAttribute('type', 'image/svg+xml');
  const portfolioFigure = page.locator('.project-card object').first();
  await portfolioFigure.scrollIntoViewIfNeeded();
  const leftPose = await moveAcrossFigure(page, portfolioFigure, 0.08);
  const rightPose = await moveAcrossFigure(page, portfolioFigure, 0.92);
  expect(leftPose).not.toBe('');
  expect(rightPose).not.toBe('');
  expect(rightPose).not.toBe(leftPose);
  expect(await portfolioFigure.evaluate(node => node.style.transform)).toBe('');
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

  const figure = page.locator('.hero-diagram iframe');
  await expect(figure).toBeVisible();
  await expect(figure).toHaveAttribute('src', '/better/raptor-engine-light.html');
  await expect(page.locator('.service-panel')).toHaveCount(4);
  await expect(page.locator('.product-panel')).toHaveCount(6);
  await expect(page.locator('.product-panel h3')).toHaveText(['FalconOS', 'Fundwise', 'Citadel', 'Noesora', 'Exbridge', 'LastLight']);
  await expect(page.locator('.product-panel .product-media object').first()).toHaveAttribute('loading', 'lazy');
  await expect(page.locator('.product-panel .product-media object').first()).toHaveAttribute('type', 'image/svg+xml');

  await page.getByRole('button', { name: 'Stay here' }).click();
  await expect(page.locator('[data-redirect-box]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('doorway products and services use simple vertical scroll panels', async ({ page }) => {
  await page.goto('/better/');
  await page.getByRole('button', { name: 'Stay here' }).click();
  await expect(page.locator('.service-panel')).toHaveCount(4);
  await expect(page.locator('.product-panel')).toHaveCount(6);
  await expect(page.locator('.carousel-controls')).toHaveCount(0);
  await expect(page.locator('[data-carousel]')).toHaveCount(0);
  await page.locator('#products').scrollIntoViewIfNeeded();
  await expect(page.getByRole('heading', { name: 'Products.' })).toBeVisible();

  for (const image of await page.locator('.product-media object').all()) {
    await image.scrollIntoViewIfNeeded();
    expect(await image.evaluate(node => node.getBoundingClientRect().width)).toBeGreaterThan(0);
    expect((await image.boundingBox()).height).toBeGreaterThanOrEqual(190);
  }
  await expect(page.locator('.product-media object').first()).toHaveCSS('mix-blend-mode', 'normal');
  expect((await page.locator('.product-panel').first().boundingBox()).height).toBeLessThan(280);
  expect(await page.locator('.product-panel h3').first().evaluate(node => parseFloat(getComputedStyle(node).fontSize))).toBeLessThan(50);
});

test('doorway product mechanisms follow the cursor and respect reduced motion', async ({ page }) => {
  await page.goto('/better/');
  await page.getByRole('button', { name: 'Stay here' }).click();
  const figure = page.locator('.product-panel').first().locator('object');
  await figure.scrollIntoViewIfNeeded();
  await expect.poll(async () => figure.evaluate(node => node.contentDocument?.documentElement.getAttribute('role'))).toBe('slider');
  for (const item of await page.locator('.product-media object').all()) {
    await item.scrollIntoViewIfNeeded();
    await expect.poll(async () => item.evaluate(node => node.contentDocument?.documentElement.getAttribute('role'))).toBe('slider');
    const leftPose = await moveAcrossFigure(page, item, 0.08, 420);
    const rightPose = await moveAcrossFigure(page, item, 0.92, 420);
    expect(leftPose).not.toBe('');
    expect(rightPose).not.toBe('');
    expect(rightPose).not.toBe(leftPose);
    expect(await item.evaluate(node => node.style.transform)).toBe('');
  }

  let objectFocused = false;
  for (let step = 0; step < 30; step += 1) {
    await page.keyboard.press('Tab');
    objectFocused = await figure.evaluate(node => document.activeElement === node);
    if (objectFocused) break;
  }
  expect(objectFocused).toBe(true);
  const beforeKey = await mechanismTransform(figure);
  await page.keyboard.press('Home');
  await page.waitForTimeout(650);
  expect(await mechanismTransform(figure)).not.toBe(beforeKey);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.keyboard.press('x');
  await figure.scrollIntoViewIfNeeded();
  expect(await mechanismTransform(figure)).toBe('');
  const reducedPose = await moveAcrossFigure(page, figure, 0.92);
  expect(reducedPose).not.toBe('');
  expect(await figure.evaluate(node => node.style.transform)).toBe('');
});

test('doorway editorial layout remains responsive', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/better/');
    await expect(page.locator('.hero-diagram')).toBeVisible();
    await expect(page.locator('.vertical-panels').first()).toBeVisible();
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
