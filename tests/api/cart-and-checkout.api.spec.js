const { test, expect } = require('@playwright/test');
const { ToolshopApi } = require('../../src/api/ToolshopApi');
const { buildUserPayload, buildBillingPayload } = require('../../src/fixtures/testData');

async function getInStockProductId(api) {
  const res = await api.getProducts({ page: 1 });
  const { data } = await res.json();
  const inStock = data.find((p) => p.in_stock && !p.is_rental);
  return inStock ? inStock.id : data[0].id;
}

test.describe('Toolshop Cart & Checkout API', () => {
  test('TC-API-015 [API-07] @P1 POST /carts creates cart and DELETE cleans up', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.createCart();
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.id).toBeTruthy();

    const delRes = await api.deleteCart(body.id);
    expect([200, 204]).toContain(delRes.status());
  });

  test('TC-API-016 [API-07] @P1 POST /carts/{id} adds product and GET reflects quantity', async ({ request }) => {
    const api = new ToolshopApi(request);
    const productId = await getInStockProductId(api);
    const { id: cartId } = await (await api.createCart()).json();

    const addRes = await api.addToCart(cartId, productId, 2);
    expect(addRes.status()).toBe(200);

    const cart = await (await api.getCart(cartId)).json();
    expect(cart.cart_items.length).toBe(1);
    expect(cart.cart_items[0].product_id).toBe(productId);
    expect(cart.cart_items[0].quantity).toBe(2);

    await api.deleteCart(cartId);
  });

  test('TC-API-017 [API-07] @P1 PUT /carts/{id}/product/quantity updates item quantity', async ({ request }) => {
    const api = new ToolshopApi(request);
    const productId = await getInStockProductId(api);
    const { id: cartId } = await (await api.createCart()).json();
    await api.addToCart(cartId, productId, 1);

    const putRes = await api.updateCartQuantity(cartId, productId, 4);
    expect(putRes.status()).toBe(200);

    const cart = await (await api.getCart(cartId)).json();
    expect(cart.cart_items[0].quantity).toBe(4);

    await api.deleteCart(cartId);
  });

  test('TC-API-018 [API-07] @P1 DELETE /carts/{id}/product/{productId} removes item', async ({ request }) => {
    const api = new ToolshopApi(request);
    const productId = await getInStockProductId(api);
    const { id: cartId } = await (await api.createCart()).json();
    await api.addToCart(cartId, productId, 1);

    const delItem = await api.deleteCartItem(cartId, productId);
    expect([200, 204]).toContain(delItem.status());

    const cart = await (await api.getCart(cartId)).json();
    expect(cart.cart_items.length).toBe(0);

    await api.deleteCart(cartId);
  });

  test('TC-API-019 [API-07] @P1 DELETE /carts/{id} makes subsequent GET return 404', async ({ request }) => {
    const api = new ToolshopApi(request);
    const { id: cartId } = await (await api.createCart()).json();
    const delRes = await api.deleteCart(cartId);
    expect([200, 204]).toContain(delRes.status());

    const getRes = await api.getCart(cartId);
    expect(getRes.status()).toBe(404);
  });

  test('TC-API-030 [API-12] @P2 POST /payment/check returns 200', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.checkPayment('cash-on-delivery', {});
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.message).toBeTruthy();
  });

  test('TC-CHK-005 [FR-CHK-04] @P2 POST /invoices/guest creates guest invoice', async ({ request }) => {
    test.fail(true, 'Known defect DEF-02: POST /invoices/guest documented in OpenAPI v5.0.0 returns 404 on live API');
    const api = new ToolshopApi(request);
    const productId = await getInStockProductId(api);
    const { id: cartId } = await (await api.createCart()).json();
    await api.addToCart(cartId, productId, 1);

    const payload = {
      ...buildBillingPayload(cartId),
      guest_email: 'guest.qa@example.com',
      guest_first_name: 'Guest',
      guest_last_name: 'Tester',
    };
    const res = await api.createGuestInvoice(payload);
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.invoice_number).toBeTruthy();
  });

  test('TC-API-023 [API-09] @P1 POST /invoices creates invoice and GET /invoices lists it', async ({ request }) => {
    test.fail(true, 'Known defect DEF-05: POST /invoices rejects valid US address (Austin, Texas, 78701) with 422');
    const api = new ToolshopApi(request);
    const user = buildUserPayload();
    await api.registerUser(user);
    const { access_token } = await (await api.login(user.email, user.password)).json();

    const productId = await getInStockProductId(api);
    const { id: cartId } = await (await api.createCart()).json();
    await api.addToCart(cartId, productId, 1);

    const invRes = await api.createInvoice(buildBillingPayload(cartId), access_token);
    expect(invRes.status()).toBe(201);
    const inv = await invRes.json();
    expect(inv.invoice_number).toBeTruthy();

    const listRes = await api.getInvoices(access_token);
    expect(listRes.status()).toBe(200);
    const listBody = await listRes.json();
    const numbers = (listBody.data || listBody).map((i) => i.invoice_number);
    expect(numbers).toContain(inv.invoice_number);
  });
});
