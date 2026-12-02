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
  await expect(page.locator('.project-card object').first()).toHaveAttribute('loading', 'lazy');
  await expect(page.locator('.project-card object').first()).toHaveAttribute('type', 'image/svg+xml');
  const portfolioFigure = page.locator('.project-card object').first();
  await portfolioFigure.scrollIntoViewIfNeeded();
  await page.locator('.project-card .project-media').first().hover();
  await expect.poll(() => portfolioFigure.evaluate(node => node.style.transform)).toContain('perspective');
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

test('doorway product illustrations animate and respect reduced motion', async ({ page }) => {
  await page.goto('/better/');
  await page.getByRole('button', { name: 'Stay here' }).click();
  const figure = page.locator('.product-panel').first().locator('object');
  await figure.scrollIntoViewIfNeeded();
  const animationName = () => figure.evaluate(node => {
    const target = node.contentDocument?.querySelector('.evidence-gate');
    return target ? node.contentDocument.defaultView.getComputedStyle(target).animationName : 'missing';
  });
  await expect.poll(animationName).toBe('evidence-pass');
  await page.locator('.product-panel .product-media').first().hover();
  await expect.poll(() => figure.evaluate(node => node.style.transform)).toContain('perspective');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.keyboard.press('x');
  await figure.scrollIntoViewIfNeeded();
  await expect.poll(animationName).toBe('none');
  await page.locator('.product-panel .product-media').first().hover();
  await expect.poll(() => figure.evaluate(node => node.style.transform)).toBe('');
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
