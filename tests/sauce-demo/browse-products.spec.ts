import { test, expect } from '@playwright/test';

// spec: test-plans/sauce-demo-core-operations.md
// seed: tests/seed.spec.ts

test.describe('Five core end-user operations', () => {
  test('Browse, sort, and inspect products', async ({ page }) => {
    // 1. Starting from a fresh browser context, sign in with standard_user / secret_sauce.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toBeVisible();

    // 2. Select Price (low to high) from Sort products.
    const sortProducts = page.getByRole('combobox', { name: 'Sort products' });
    await sortProducts.selectOption({ label: 'Price (low to high)' });
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(page.locator('.inventory_item_price')).toHaveText([
      '$7.99',
      '$9.99',
      '$15.99',
      '$15.99',
      '$29.99',
      '$49.99',
    ]);

    // 3. Open the Sauce Labs Backpack details from its product listing.
    await page.locator('[data-test="item-4-img-link"]').click();
    await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(
      page.getByText(
        'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
        { exact: true },
      ),
    ).toBeVisible();
    await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();

    // 4. Select Back to products.
    await page.getByRole('button', { name: 'Back to products' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toBeVisible();
  });
});
