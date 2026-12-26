const path = require('path');
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/HomePage');
const { ProductPage } = require('../../src/pages/ProductPage');
const { CheckoutPage } = require('../../src/pages/CheckoutPage');
const { AccountPage } = require('../../src/pages/AccountPage');
const { ContactPage } = require('../../src/pages/ContactPage');

const authFile = path.join(process.cwd(), 'playwright', '.auth', 'user.json');

test.describe('Authenticated Checkout & Account UI', () => {
  test.use({ storageState: authFile });

  test('TC-CHK-003 [FR-CHK-03] @P1 @e2e full E2E purchase journey creates invoice', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.clickFirstProduct();

    const prod = new ProductPage(page);
    await prod.addToCart();
    await expect(home.cartQuantityBadge).toHaveText('1');

    const checkout = new CheckoutPage(page);
    await checkout.goto();
    await checkout.proceedStep1.click();
    await checkout.proceedStep2.click();

    await expect(checkout.street).toHaveValue(/\S+/);
    await checkout.houseNumber.fill('10');
    await expect(checkout.proceedStep3).toBeEnabled();
    await checkout.proceedStep3.click();

    await checkout.paymentMethod.selectOption('cash-on-delivery');
    await Promise.all([
      page.waitForResponse((r) => r.url().includes('/payment/check') && r.status() === 200),
      checkout.finishButton.click(),
    ]);
    await expect(checkout.paymentSuccess).toBeVisible();

    await checkout.finishButton.click();
    await expect(checkout.orderConfirmation).toBeVisible({ timeout: 15000 });
    await expect(checkout.orderConfirmation).toContainText('INV-');
  });

  test('TC-ACC-004 [FR-ACC-04] @P1 customer can view /account/invoices', async ({ page }) => {
    await page.goto('/account/invoices');
    await expect(page).toHaveURL(/\/account\/invoices/);
    const acc = new AccountPage(page);
    await expect(acc.pageTitle).toContainText('Invoices');
  });

  test('TC-ACC-001 [FR-ACC-01] [FR-ACC-03] @P2 add and remove favorite on /account/favorites', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.clickFirstProduct();

    const prod = new ProductPage(page);
    await Promise.all([
      page.waitForResponse((r) => r.url().includes('/favorites') && r.request().method() === 'POST'),
      prod.addToFavoritesButton.click(),
    ]);

    await page.goto('/account/favorites');
    const deleteBtn = page.locator('[data-test="delete"]').first();
    await expect(deleteBtn).toBeVisible();
    await deleteBtn.click();
  });

  test('TC-ACC-005 [FR-ACC-05] @P2 customer can open and save /account/profile', async ({ page }) => {
    await page.goto('/account/profile');
    const phone = page.locator('[data-test="phone"]');
    await expect(phone).toHaveValue(/\d+/);
    await phone.fill('01711223344');
    await page.locator('[data-test="update-profile-submit"]').click();
    await expect(page.locator('.alert-success, .toast-message').first()).toBeVisible();
  });

  test('TC-AUTH-013 [FR-AUTH-09] @P1 authenticated user can sign out via navbar', async ({ page }) => {
    const acc = new AccountPage(page);
    await acc.goto();
    await acc.signOut();
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});

test.describe('Guest Account & Contact UI', () => {
  test('TC-ACC-002 [FR-ACC-02] @P2 guest clicking add to favorites sees unauthorized error', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.clickFirstProduct();
    const prod = new ProductPage(page);
    await prod.addToFavoritesButton.click();
    await expect(prod.toast).toContainText('Unauthorized');
  });

  test('TC-ACC-006 [FR-ACC-06] @P1 contact form valid 50+ char message succeeds', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.goto();
    await contact.submitContact({
      firstName: 'Amir',
      lastName: 'Tester',
      email: 'amir.qa@example.com',
      message: 'This is a valid test inquiry message exceeding fifty characters in length.',
    });
    await expect(contact.successAlert).toBeVisible();
  });

  test('TC-ACC-007 [FR-ACC-07] @P2 contact form 49-char message shows min length error', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.goto();
    await contact.submitContact({
      firstName: 'Amir',
      lastName: 'Tester',
      email: 'amir.qa@example.com',
      message: 'A'.repeat(49),
    });
    await expect(contact.messageError).toHaveText('Message must be minimal 50 characters');
  });
});
