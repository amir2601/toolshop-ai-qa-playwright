const { test, expect } = require('@playwright/test');
const { ToolshopApi } = require('../../src/api/ToolshopApi');
const { buildUserPayload } = require('../../src/fixtures/testData');

test.describe('Toolshop Auth & User API', () => {
  test('TC-API-001 [API-01] @P1 register new user returns 201', async ({ request }) => {
    const api = new ToolshopApi(request);
    const user = buildUserPayload();
    const res = await api.registerUser(user);
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.id).toBeTruthy();
    expect(body.email).toBe(user.email);
  });

  test('TC-API-002 [API-01] @P1 register with missing email returns 422', async ({ request }) => {
    const api = new ToolshopApi(request);
    const user = buildUserPayload();
    delete user.email;
    const res = await api.registerUser(user);
    expect(res.status()).toBe(422);
  });

  test('TC-API-003 [API-01] @P1 register with duplicate email returns 422', async ({ request }) => {
    const api = new ToolshopApi(request);
    const user = buildUserPayload();
    const first = await api.registerUser(user);
    expect(first.status()).toBe(201);

    const dup = await api.registerUser(user);
    expect([409, 422]).toContain(dup.status());
  });

  test('TC-API-004 [API-02] @P1 login with valid credentials returns 200 and JWT', async ({ request }) => {
    const api = new ToolshopApi(request);
    const user = buildUserPayload();
    await api.registerUser(user);

    const res = await api.login(user.email, user.password);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.access_token).toBeTruthy();
    expect(body.token_type.toLowerCase()).toBe('bearer');
    expect(body.expires_in).toBeGreaterThan(0);
  });

  test('TC-API-005 [API-02] @P1 login with invalid password returns 401', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.login('nonexistent.qa@example.com', 'WrongPass!123');
    expect(res.status()).toBe(401);
  });

  test('TC-API-006 [API-03] @P1 GET /users/me with valid token returns current user', async ({ request }) => {
    const api = new ToolshopApi(request);
    const user = buildUserPayload();
    await api.registerUser(user);
    const loginRes = await api.login(user.email, user.password);
    const { access_token } = await loginRes.json();

    const meRes = await api.getMe(access_token);
    expect(meRes.status()).toBe(200);
    const me = await meRes.json();
    expect(me.email).toBe(user.email);
  });

  test('TC-API-007 [API-03] @P1 GET /users/me without token returns 401', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.getMe();
    expect(res.status()).toBe(401);
  });

  test('FR-AUTH-09 @P1 GET /users/logout invalidates token', async ({ request }) => {
    const api = new ToolshopApi(request);
    const user = buildUserPayload();
    await api.registerUser(user);
    const loginRes = await api.login(user.email, user.password);
    const { access_token } = await loginRes.json();

    const logoutRes = await api.logout(access_token);
    expect(logoutRes.status()).toBe(200);

    const meAfter = await api.getMe(access_token);
    expect(meAfter.status()).toBe(401);
  });

  test('TC-AUTH-012 [FR-AUTH-08] @P2 POST /users/forgot-password returns 200', async ({ request }) => {
    const api = new ToolshopApi(request);
    const user = buildUserPayload();
    await api.registerUser(user);
    const res = await api.forgotPassword(user.email);
    expect(res.status()).toBe(200);
  });
});
