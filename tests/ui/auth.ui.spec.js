const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../src/pages/LoginPage');
const { RegisterPage } = require('../../src/pages/RegisterPage');
const { ToolshopApi } = require('../../src/api/ToolshopApi');
const { buildUserPayload } = require('../../src/fixtures/testData');

test.describe('Toolshop Auth UI', () => {
  test('TC-AUTH-001 [FR-AUTH-01] @P1 register new customer redirects to login', async ({ page }) => {
    const regPage = new RegisterPage(page);
    const user = buildUserPayload();
    await regPage.goto();
    await regPage.register(user);
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('TC-AUTH-002 [FR-AUTH-02] @P1 duplicate email registration shows error', async ({ page, request }) => {
    const api = new ToolshopApi(request);
    const user = buildUserPayload();
    await api.registerUser(user);

    const regPage = new RegisterPage(page);
    await regPage.goto();
    await regPage.register(user);
    await expect(regPage.registerError).toBeVisible();
  });

  test('TC-AUTH-003 [FR-AUTH-03] @P1 empty registration submit shows field errors', async ({ page }) => {
    const regPage = new RegisterPage(page);
    await regPage.goto();
    await regPage.submitButton.click();
    await expect(regPage.fieldErrors.first()).toBeVisible();
    expect(await regPage.fieldErrors.count()).toBeGreaterThanOrEqual(10);
  });

  test('TC-AUTH-006 [FR-AUTH-05] @P1 valid login navigates to /account', async ({ page, request }) => {
    const api = new ToolshopApi(request);
    const user = buildUserPayload();
    await api.registerUser(user);

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(user.email, user.password);
    await expect(page).toHaveURL(/\/account/);
  });

  test('TC-AUTH-007 [FR-AUTH-06] @P1 invalid login shows Invalid email or password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('invalid@example.com', 'wrongpass123');
    await expect(loginPage.loginError).toBeVisible();
    await expect(loginPage.loginError).toContainText('Invalid email or password');
  });

  test('TC-AUTH-009 [FR-AUTH-07] @P2 empty email shows Email is required', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.passwordInput.fill('SomePass123');
    await loginPage.submitButton.click();
    await expect(loginPage.emailError).toHaveText('Email is required');
  });

  test('TC-AUTH-010 [FR-AUTH-07] @P2 empty password shows Password is required', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.emailInput.fill('user@example.com');
    await loginPage.submitButton.click();
    await expect(loginPage.passwordError).toHaveText('Password is required');
  });

  test('TC-AUTH-011 [FR-AUTH-07] @P2 both fields empty shows both required errors', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.submitButton.click();
    await expect(loginPage.emailError).toHaveText('Email is required');
    await expect(loginPage.passwordError).toHaveText('Password is required');
  });

  test('TC-AUTH-014 [FR-AUTH-10] @P1 guest navigating to /account redirects to login', async ({ page }) => {
    await page.goto('/account');
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('TC-AUTH-015 [NFR-03] @P2 password input is masked with type=password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });
});
