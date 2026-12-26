const { test, expect } = require('@playwright/test');
const { ToolshopApi } = require('../../src/api/ToolshopApi');
const { buildUserPayload, buildBillingPayload } = require('../../src/fixtures/testData');

test.describe('Toolshop Favorites, Contact & Data Isolation API', () => {
  test('TC-API-020 [API-08] @P2 authenticated user can add, list, and delete favorite', async ({ request }) => {
    const api = new ToolshopApi(request);
    const user = buildUserPayload();
    await api.registerUser(user);
    const { access_token } = await (await api.login(user.email, user.password)).json();

    const products = await (await api.getProducts()).json();
    const productId = products.data[0].id;

    const addRes = await api.addFavorite(productId, access_token);
    expect(addRes.status()).toBe(201);
    const fav = await addRes.json();
    expect(fav.id).toBeTruthy();

    const listRes = await api.getFavorites(access_token);
    expect(listRes.status()).toBe(200);
    const list = await listRes.json();
    expect(list.some((f) => f.id === fav.id)).toBe(true);

    const delRes = await api.deleteFavorite(fav.id, access_token);
    expect([200, 204]).toContain(delRes.status());
  });

  test('TC-API-021 [API-08] @P2 POST /favorites without token returns 401', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.addFavorite('1');
    expect(res.status()).toBe(401);
  });

  test('TC-API-025 [API-09] @P1 GET /invoices without token returns 401', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.getInvoices();
    expect(res.status()).toBe(401);
  });

  test('TC-API-026 [API-10] [NFR-05] @P1 data isolation: User B cannot read User A invoice', async ({ request }) => {
    const api = new ToolshopApi(request);

    // User A registers, logs in, and creates an invoice
    const userA = buildUserPayload();
    await api.registerUser(userA);
    const tokenA = (await (await api.login(userA.email, userA.password)).json()).access_token;

    const products = (await (await api.getProducts()).json()).data;
    const productId = products.find((p) => p.in_stock && !p.is_rental).id;
    const cartId = (await (await api.createCart()).json()).id;
    await api.addToCart(cartId, productId, 1);
    const invA = await (await api.createInvoice(buildBillingPayload(cartId), tokenA)).json();

    // User B registers and logs in
    const userB = buildUserPayload();
    await api.registerUser(userB);
    const tokenB = (await (await api.login(userB.email, userB.password)).json()).access_token;

    const crossRes = await api.getInvoice(invA.id, tokenB);
    expect([403, 404]).toContain(crossRes.status());
  });

  test('TC-API-027 [API-10] [NFR-05] @P1 data isolation: User B cannot read User A profile', async ({ request }) => {
    const api = new ToolshopApi(request);

    const userA = buildUserPayload();
    const regA = await (await api.registerUser(userA)).json();

    const userB = buildUserPayload();
    await api.registerUser(userB);
    const tokenB = (await (await api.login(userB.email, userB.password)).json()).access_token;

    const crossRes = await api.getUser(regA.id, tokenB);
    expect([403, 404]).toContain(crossRes.status());
  });

  test('TC-API-028 [API-11] @P1 POST /messages with 50-char message succeeds', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.sendMessage({
      first_name: 'Amir',
      last_name: 'Tester',
      email: 'amir.qa@example.com',
      subject: 'webmaster',
      message: 'A'.repeat(50),
    });
    expect([200, 201]).toContain(res.status());
  });

  test('TC-API-029 [API-11] @P2 POST /messages with 49-char message returns 422', async ({ request }) => {
    test.fail(true, 'Known defect DEF-01: backend POST /messages accepts < 50 chars (returns 200) despite UI enforcing 50-char minimum');
    const api = new ToolshopApi(request);
    const res = await api.sendMessage({
      first_name: 'Amir',
      last_name: 'Tester',
      email: 'amir.qa@example.com',
      subject: 'webmaster',
      message: 'A'.repeat(49),
    });
    expect(res.status()).toBe(422);
  });
});
