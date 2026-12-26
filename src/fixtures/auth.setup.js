const fs = require('fs');
const path = require('path');
const { test: setup, expect } = require('@playwright/test');
const { ToolshopApi } = require('../api/ToolshopApi');
const { buildUserPayload } = require('./testData');

const authDir = path.join(process.cwd(), 'playwright', '.auth');
const authFile = path.join(authDir, 'user.json');
const metaFile = path.join(authDir, 'user-meta.json');

setup('authenticate shared test user via API and save storageState', async ({ page, request }) => {
  fs.mkdirSync(authDir, { recursive: true });
  const api = new ToolshopApi(request);

  let email = process.env.TEST_USER_EMAIL;
  let password = process.env.TEST_USER_PASSWORD;

  if (!email || !password) {
    const userPayload = buildUserPayload({ email: buildUserPayload().email });
    const regRes = await api.registerUser(userPayload);
    expect(regRes.status()).toBe(201);
    email = userPayload.email;
    password = userPayload.password;
  }

  const loginRes = await api.login(email, password);
  expect(loginRes.status()).toBe(200);
  const loginBody = await loginRes.json();
  expect(loginBody.access_token).toBeTruthy();

  await page.goto('/auth/login');
  await page.locator('[data-test="email"]').fill(email);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-submit"]').click();
  await expect(page).toHaveURL(/\/account/);

  await page.context().storageState({ path: authFile });
  fs.writeFileSync(metaFile, JSON.stringify({ email, password, token: loginBody.access_token }, null, 2));
});
