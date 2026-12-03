import { test, expect } from '@playwright/test';
for (const width of [320, 375, 768, 1280, 1600]) {
  test('responsive without horizontal overflow at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('#hero-title')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow).toBe(false);
  });
}
test('Arabic default and English switching', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.locator('#toggle-language').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
test('dark/light theme persisted', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.locator('#toggle-theme').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
test('mobile navigation opens and closes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.locator('#toggle-menu').click();
  await expect(page.locator('#toggle-menu')).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#primary-nav a[href="#services"]').click();
  await expect(page.locator('#toggle-menu')).toHaveAttribute('aria-expanded', 'false');
});
test('quote form validates required fields', async ({ page }) => {
  await page.goto('/');
  await page.locator('#quote-form button[type=submit]').click();
  const valid = await page.locator('#quote-form').evaluate((form: HTMLFormElement) => form.checkValidity());
  expect(valid).toBe(false);
});

test('capture review screenshots in both layouts and themes', async ({ page }) => {
  for (const size of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(size);
    await page.goto('/');
    await page.screenshot({ path: 'test-results/visual-' + size.width + '-ar-dark.png', fullPage: true });
    await page.locator('#toggle-language').click();
    await page.locator('#toggle-theme').click();
    await page.screenshot({ path: 'test-results/visual-' + size.width + '-en-light.png', fullPage: true });
    await page.context().clearCookies();
    await page.evaluate(() => localStorage.clear());
  }
});
