class ProductPage {
  constructor(page) {
    this.page = page;
    this.productName = page.locator('[data-test="product-name"]');
    this.unitPrice = page.locator('[data-test="unit-price"]');
    this.description = page.locator('[data-test="product-description"]');
    this.co2Badge = page.locator('[data-test="co2-rating-badge"]');
    this.specsTable = page.locator('[data-test="product-specs"]');
    this.specRows = page.locator('[data-test="spec-row"]');
    this.decreaseQty = page.locator('[data-test="decrease-quantity"]');
    this.increaseQty = page.locator('[data-test="increase-quantity"]');
    this.quantityInput = page.locator('[data-test="quantity"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.addToFavoritesButton = page.locator('[data-test="add-to-favorites"]');
    this.addToCompareButton = page.locator('[data-test="add-to-compare"]');
    this.outOfStock = page.locator('[data-test="out-of-stock"]');
    this.toast = page.locator('.toast-message, #toast-container .ngx-toastr');
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}

module.exports = { ProductPage };
