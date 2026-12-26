const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/HomePage');
const { ProductPage } = require('../../src/pages/ProductPage');
const { CheckoutPage } = require('../../src/pages/CheckoutPage');

async function openFirstInStockProduct(page) {
  const home = new HomePage(page);
  await home.goto();
  await home.clickFirstProduct();
  const prod = new ProductPage(page);
  await prod.productName.waitFor({ state: 'visible' });
  return prod;
}

test.describe('Toolshop Product Detail & Cart UI', () => {
  test('TC-PROD-001 [FR-PROD-01] @P1 product detail shows name, price, description, CO2 badge', async ({ page }) => {
    const prod = await openFirstInStockProduct(page);
    await expect(prod.productName).toBeVisible();
    await expect(prod.unitPrice).toBeVisible();
    await expect(prod.description).toBeVisible();
    await expect(prod.co2Badge).toBeVisible();
  });

  test('TC-PROD-002 [FR-PROD-02] @P2 product detail displays specifications section when present', async ({ page }) => {
    const prod = await openFirstInStockProduct(page);
    await expect(prod.specsTable).toBeVisible();
  });

  test('TC-PROD-003 [FR-PROD-03] @P1 quantity stepper cannot decrement below 1', async ({ page }) => {
    const prod = await openFirstInStockProduct(page);
    await expect(prod.quantityInput).toHaveValue('1');
    await prod.decreaseQty.click();
    await expect(prod.quantityInput).toHaveValue('1');
  });

  test('TC-PROD-004 [FR-PROD-03] @P1 quantity stepper increments to 2 and decrements to 1', async ({ page }) => {
    const prod = await openFirstInStockProduct(page);
    await prod.increaseQty.click();
    await expect(prod.quantityInput).toHaveValue('2');
    await prod.decreaseQty.click();
    await expect(prod.quantityInput).toHaveValue('1');
  });

  test('TC-PROD-007 [FR-PROD-05] @P3 add to compare button is enabled and clickable', async ({ page }) => {
    const prod = await openFirstInStockProduct(page);
    await expect(prod.addToCompareButton).toBeEnabled();
    await prod.addToCompareButton.click();
  });

  test('TC-CART-001 [FR-CART-01] @P1 add to cart increments navbar cart badge', async ({ page }) => {
    const home = new HomePage(page);
    const prod = await openFirstInStockProduct(page);
    await prod.addToCart();
    await expect(home.cartQuantityBadge).toHaveText('1');
  });

  test('TC-CART-002 [FR-CART-02] @P1 checkout page displays added item title, qty, price, total', async ({ page }) => {
    const home = new HomePage(page);
    const prod = await openFirstInStockProduct(page);
    const title = (await prod.productName.textContent()).trim();
    await prod.increaseQty.click();
    await prod.addToCart();
    await expect(home.cartQuantityBadge).toHaveText('2');

    const checkout = new CheckoutPage(page);
    await checkout.goto();
    await expect(checkout.productTitles.first()).toContainText(title);
    await expect(checkout.productQuantities.first()).toHaveValue('2');
    await expect(checkout.cartTotal).toBeVisible();
  });

  test('TC-CART-003 [FR-CART-03] @P1 updating quantity in cart recalculates cart total', async ({ page }) => {
    const home = new HomePage(page);
    const prod = await openFirstInStockProduct(page);
    await prod.addToCart();
    await expect(home.cartQuantityBadge).toHaveText('1');

    const checkout = new CheckoutPage(page);
    await checkout.goto();
    const initialTotal = await checkout.cartTotal.textContent();

    await checkout.productQuantities.first().fill('3');
    await checkout.productQuantities.first().press('Enter');
    await expect(checkout.cartTotal).not.toHaveText(initialTotal);
  });

  test('TC-CART-004 [FR-CART-04] @P1 removing item from cart empties cart table', async ({ page }) => {
    const home = new HomePage(page);
    const prod = await openFirstInStockProduct(page);
    await prod.addToCart();
    await expect(home.cartQuantityBadge).toHaveText('1');

    const checkout = new CheckoutPage(page);
    await checkout.goto();
    await page.locator('a.btn-danger').first().click();
    await expect(checkout.productTitles).toHaveCount(0);
  });

  test('TC-NFR-001 [NFR-01] @P2 home catalog loads within 3000 ms', async ({ page }) => {
    const home = new HomePage(page);
    const start = Date.now();
    await home.goto();
    const elapsed = Date.now() - start;
    expect(elapsed).toBeLessThan(3000);
  });
});
