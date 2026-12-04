import { test, expect } from '@playwright/test';

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`Ajil is discoverable and readable in both languages at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const menu = page.locator('#toggle-menu');
    if (await menu.isVisible()) await menu.click();
    await page.locator('#primary-nav a[href="#products"]').click();
    await expect(page).toHaveURL(/#products$/);
    if (await menu.isVisible()) await expect(menu).toHaveAttribute('aria-expanded', 'false');
    const product = page.locator('#products');
    await expect(product.getByRole('heading', { name: /آجِل/ })).toBeVisible();
    await expect(product.getByText(/30 يومًا/)).toBeVisible();
    for (const [lang, dir, theme] of [['ar','rtl','dark'],['ar','rtl','light'],['en','ltr','light'],['en','ltr','dark']]) {
      const root = page.locator('html');
      if (await root.getAttribute('lang') !== lang) await page.locator('#toggle-language').click();
      if (await root.getAttribute('data-theme') !== theme) await page.locator('#toggle-theme').click();
      await expect(root).toHaveAttribute('dir', dir);
      await expect(root).toHaveAttribute('data-theme', theme);
      await expect(product.getByRole('heading', { name: lang === 'ar' ? /آجِل/ : /Ajil/ })).toBeVisible();
      const metrics = await product.evaluate((e) => ({
        pageWidth: document.documentElement.scrollWidth,
        anchorWidth: innerWidth,
        productWidth: e.scrollWidth,
        sectionWidth: e.clientWidth,
        font: parseFloat(getComputedStyle(e.querySelector('.product-lead')!).fontSize),
      }));
      expect(metrics.pageWidth - metrics.anchorWidth).toBeLessThanOrEqual(1);
      expect(metrics.productWidth - metrics.sectionWidth).toBeLessThanOrEqual(1);
      expect(metrics.font).toBeGreaterThanOrEqual(17);
    }
    await product.locator('summary').click();
    await expect(product.getByText(/reverse entry/i)).toBeVisible();
    await product.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(product.locator('details')).not.toHaveAttribute('open');
  });
}
