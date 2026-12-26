const { test, expect } = require('@playwright/test');
const { ToolshopApi } = require('../../src/api/ToolshopApi');

test.describe('Toolshop Catalog & Product API', () => {
  test('TC-API-008 [API-04] @P1 GET /products returns paginated product list', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.getProducts({ page: 1 });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data[0]).toHaveProperty('id');
    expect(body.data[0]).toHaveProperty('name');
    expect(body.data[0]).toHaveProperty('price');
  });

  test('TC-API-009 [API-04] @P1 GET /products/search?q=pliers returns matching products', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.searchProducts('pliers');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBeGreaterThan(0);
    for (const item of body.data) {
      expect(`${item.name} ${item.description}`.toLowerCase()).toContain('pliers');
    }
  });

  test('TC-API-010 [API-04] @P2 GET /products/search with unknown term returns empty data', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.searchProducts('xyznonexistent999');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data).toEqual([]);
  });

  test('TC-API-011 [API-05] @P1 GET /products/{id} returns valid product', async ({ request }) => {
    const api = new ToolshopApi(request);
    const list = await (await api.getProducts()).json();
    const id = list.data[0].id;

    const res = await api.getProduct(id);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(id);
    expect(body.name).toBe(list.data[0].name);
  });

  test('TC-API-012 [API-05] @P1 GET /products/{invalid} returns 404', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.getProduct('00000000000000000000000000');
    expect(res.status()).toBe(404);
    const body = await res.json();
    expect(body.message).toBe('Requested item not found');
  });

  test('TC-API-013 [API-06] @P2 GET /categories/tree returns categories', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.getCategoriesTree();
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  test('TC-API-014 [API-06] @P2 GET /brands returns brands', async ({ request }) => {
    const api = new ToolshopApi(request);
    const res = await api.getBrands();
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  test('FR-PROD-02 @P2 GET /products/{id}/specs returns specs array', async ({ request }) => {
    const api = new ToolshopApi(request);
    const list = await (await api.getProducts()).json();
    const res = await api.getProductSpecs(list.data[0].id);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
  });

  test('TC-NFR-002 [NFR-02] @P2 search API responds under 1500 ms', async ({ request }) => {
    const api = new ToolshopApi(request);
    const start = Date.now();
    const res = await api.searchProducts('pliers');
    const elapsed = Date.now() - start;
    expect(res.status()).toBe(200);
    expect(elapsed).toBeLessThan(1500);
  });
});
