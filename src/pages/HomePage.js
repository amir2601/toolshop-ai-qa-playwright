class HomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchSubmit = page.locator('[data-test="search-submit"]');
    this.searchReset = page.locator('[data-test="search-reset"]');
    this.sortSelect = page.locator('[data-test="sort"]');
    this.productNames = page.locator('[data-test="product-name"]');
    this.productPrices = page.locator('[data-test="product-price"]');
    this.productCards = page.locator('[data-test^="product-"]');
    this.noResults = page.locator('[data-test="no-results"]');
    this.filtersPanel = page.locator('[data-test="filters"]');
    this.navCategories = page.locator('[data-test="nav-categories"]');
    this.navHandTools = page.locator('[data-test="nav-hand-tools"]');
    this.navCart = page.locator('[data-test="nav-cart"]');
    this.cartQuantityBadge = page.locator('[data-test="cart-quantity"]');
  }

  async goto() {
    await this.page.goto('/');
    await this.productNames.first().waitFor({ state: 'visible' });
  }

  async search(term) {
    await this.searchInput.fill(term);
    await Promise.all([
      this.page.waitForResponse((r) => r.url().includes('/products') && r.status() === 200),
      this.searchSubmit.click(),
    ]);
  }

  async resetSearch() {
    await Promise.all([
      this.page.waitForResponse((r) => r.url().includes('/products') && r.status() === 200),
      this.searchReset.click(),
    ]);
  }

  async sortBy(value) {
    await Promise.all([
      this.page.waitForResponse((r) => r.url().includes('/products') && r.status() === 200),
      this.sortSelect.selectOption(value),
    ]);
    await this.page.waitForTimeout(500);
  }

  async clickFirstProduct() {
    await this.productNames.first().click();
  }
}

module.exports = { HomePage };
