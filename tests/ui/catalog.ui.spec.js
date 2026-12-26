const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/HomePage');

test.describe('Toolshop Catalog, Search, Filter & Sort UI', () => {
  test('TC-CAT-001 [FR-CAT-01] @P1 home page displays 9 paginated product cards', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(home.productNames).toHaveCount(9);
    await expect(home.productPrices.first()).toBeVisible();
  });

  test('TC-CAT-002 [FR-CAT-02] @P1 searching Pliers filters matching products', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.search('Pliers');
    const count = await home.productNames.count();
    expect(count).toBeGreaterThan(0);
    const firstTitle = await home.productNames.first().textContent();
    expect(firstTitle.toLowerCase()).toContain('pliers');
  });

  test('TC-CAT-003 [FR-CAT-03] @P2 searching unknown keyword shows empty state', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.search('xyznonexistent999');
    await expect(home.productNames).toHaveCount(0);
    await expect(home.noResults).toContainText('There are no products found.');
  });

  test('TC-CAT-004 [FR-CAT-04] @P2 search reset restores 9 default products', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.search('Pliers');
    await home.resetSearch();
    await expect(home.searchInput).toHaveValue('');
    await expect(home.productNames).toHaveCount(9);
  });

  test('TC-CAT-005 [FR-CAT-05] @P1 filtering by category checkbox updates product grid', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    const firstCategoryCheckbox = home.filtersPanel.locator('input[name="category_id"]').first();
    await Promise.all([
      page.waitForResponse((r) => r.url().includes('/products') && r.status() === 200),
      firstCategoryCheckbox.check(),
    ]);
    expect(await home.productNames.count()).toBeGreaterThan(0);
  });

  test('TC-CAT-006 [FR-CAT-06] @P2 filtering by brand checkbox updates product grid', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    const firstBrandCheckbox = home.filtersPanel.locator('input[name="brand_id"]').first();
    await Promise.all([
      page.waitForResponse((r) => r.url().includes('/products') && r.status() === 200),
      firstBrandCheckbox.check(),
    ]);
    expect(await home.productNames.count()).toBeGreaterThan(0);
  });

  test('TC-CAT-007 [FR-CAT-07] @P2 sort by Price (Low - High) orders prices ascending', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.sortBy('price,asc');
    const rawPrices = await home.productPrices.allTextContents();
    const prices = rawPrices.map((p) => parseFloat(p.replace(/[^0-9.]/g, '')));
    for (let i = 1; i < prices.length; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
    }
  });

  test('TC-CAT-008 [FR-CAT-07] @P2 sort by Name (Z - A) orders names descending', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.sortBy('name,desc');
    const names = (await home.productNames.allTextContents()).map((n) => n.trim().toLowerCase());
    expect(names.length).toBeGreaterThan(1);
    expect(names[0].localeCompare(names[names.length - 1])).toBeGreaterThanOrEqual(0);
  });

  test('TC-CAT-009 [FR-CAT-08] @P2 top nav Categories -> Hand Tools navigates to category page', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.navCategories.click();
    await home.navHandTools.click();
    await expect(page).toHaveURL(/\/category\/hand-tools/);
  });

  test('TC-CAT-010 [FR-CAT-01] @P2 pagination page 2 loads additional products', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    const page2Link = page.locator('[aria-label="Page-2"]').first();
    await page2Link.click();
    await expect(page.locator('li.page-item.active')).toContainText('2');
    expect(await home.productNames.count()).toBeGreaterThan(0);
  });
});
